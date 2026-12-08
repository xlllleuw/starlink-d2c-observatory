// Azimuth runs clockwise from north; zenith is the center, horizon the rim.
export function skyPosition(azimuth, elevation) {
  const r=96*(90-elevation)/90, a=azimuth*Math.PI/180;
  return {x:120+r*Math.sin(a),y:120-r*Math.cos(a)};
}

function sampleSkyPass(sat, observer, time, satellite) {
  const origin = { time, azimuth: sat.geo.azimuth, elevation: sat.geo.elevation };
  const stepMs = 10_000;
  const periodMs = Math.min(130, 2 * Math.PI / sat.satrec.no) * 60_000;

  function sampleSide(step) {
    const samples = [];
    let last = origin;
    for (let offset = step; Math.abs(offset) <= periodMs; offset += step) {
      const sampleTime = time + offset;
      const date = new Date(sampleTime);
      const position = satellite.propagate(sat.satrec, date)?.position;
      if (!position) break;
      const ecf = satellite.eciToEcf(position, satellite.gstime(date));
      const look = satellite.ecfToLookAngles(observer, ecf);
      const azimuth = look.azimuth * 180 / Math.PI;
      const elevation = look.elevation * 180 / Math.PI;
      if (!Number.isFinite(azimuth) || !Number.isFinite(elevation)) break;
      if (elevation <= 0) {
        // Interpolate the horizon crossing along the shorter azimuth arc.
        const fraction = last.elevation / (last.elevation - elevation);
        const azimuthDelta = (azimuth - last.azimuth + 540) % 360 - 180;
        samples.push({
          time: last.time + (sampleTime - last.time) * fraction,
          azimuth: last.azimuth + azimuthDelta * fraction,
          elevation: 0,
        });
        break;
      }
      last = { time: sampleTime, azimuth, elevation };
      samples.push(last);
    }
    return samples;
  }

  const samples = [...sampleSide(-stepMs).reverse(), origin, ...sampleSide(stepMs)];
  return {
    startTime: samples[0].time,
    endTime: samples.at(-1).time,
    points: samples.map(({ azimuth, elevation }) => {
      const { x, y } = skyPosition(azimuth, elevation);
      return `${x.toFixed(2)},${y.toFixed(2)}`;
    }).join(' '),
  };
}

export function createSkyView(svg, status, selectSatellite) {
  const ns='http://www.w3.org/2000/svg', points=new Map();
  svg.innerHTML=`
    <g class="sky-grid"><circle cx="120" cy="120" r="96"/><circle cx="120" cy="120" r="64"/><circle cx="120" cy="120" r="32"/><path d="M24 120H216M120 24V216"/></g>
    <polyline class="sky-pass" aria-hidden="true"/>
    <g class="sky-labels"><text x="120" y="15">N</text><text x="230" y="124">E</text><text x="120" y="234">S</text><text x="10" y="124">W</text><text x="137" y="36">0°</text><text x="137" y="68">30°</text><text x="137" y="100">60°</text><text x="120" y="124">90°</text></g>
    <g class="sky-points"></g>`;
  const layer=svg.querySelector('.sky-points');
  const passLine = svg.querySelector('.sky-pass');
  let pass;
  return (satellites,active,selected,passContext)=>{
    const visible=active?satellites.filter(s=>s.geo&&Number.isFinite(s.geo.azimuth)&&s.geo.elevation>0&&s.geo.elevation<=90):[];
    const ids=new Set(visible.map(s=>s.noradId));
    for(const [id,node] of points)if(!ids.has(id)){node.remove();points.delete(id);}
    for(const s of visible){
      let node=points.get(s.noradId);
      if(!node){
        node=document.createElementNS(ns,'g');node.setAttribute('role','button');node.setAttribute('tabindex','0');node.classList.add('sky-satellite');
        node.innerHTML='<title></title><circle class="sky-hit" r="9"/><circle class="sky-dot" r="3.5"/>';
        node.addEventListener('click',()=>selectSatellite(s.noradId));
        node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectSatellite(s.noradId);}});
        layer.append(node);points.set(s.noradId,node);
      }
      const p=skyPosition(s.geo.azimuth,s.geo.elevation),inclination=s.satrec.inclo*180/Math.PI;
      node.setAttribute('transform',`translate(${p.x},${p.y})`);
      node.style.color=Math.abs(inclination-53)<Math.abs(inclination-43)?'#b58aff':'#70d6ed';
      node.classList.toggle('selected',s.noradId===selected);
      const label=`${s.name.replace(/\s*\[DTC\]\s*/g,'')} · Az ${s.geo.azimuth.toFixed(1)}° · El ${s.geo.elevation.toFixed(1)}°`;
      node.setAttribute('aria-label',label);node.querySelector('title').textContent=label;
    }
    const target = passContext && visible.find(sat => sat.noradId === selected);
    if (target) {
      const { observer, time, satellite } = passContext;
      const { latitude, longitude, height } = observer;
      if (!pass || pass.satrec !== target.satrec || pass.latitude !== latitude ||
          pass.longitude !== longitude || pass.height !== height || time < pass.startTime || time > pass.endTime) {
        pass = { satrec: target.satrec, latitude, longitude, height, ...sampleSkyPass(target, observer, time, satellite) };
        passLine.setAttribute('points', pass.points);
        passLine.style.color = points.get(target.noradId).style.color;
      }
    } else if (pass) {
      pass = null;
      passLine.removeAttribute('points');
    }
    status.textContent=active?`${visible.length} above horizon`:'Select an observer location';
  };
}
