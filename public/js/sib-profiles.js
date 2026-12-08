// PCI 392 (U.S. IQ, LTE B25) and the public One NZ B3 decode.
const profiles = {
  SIB1: [
    ["Network identity", [
      ["First PLMN · MCC","mcc","310","530"],
      ["First PLMN · MNC","mnc","830","13"],
      ["First PLMN · operator reservation","cellReservedForOperatorUse","notReserved","notReserved"],
      ["Second PLMN · MCC","mcc","312",null],
      ["Second PLMN · MNC","mnc","190",null],
      ["Second PLMN · operator reservation","cellReservedForOperatorUse","notReserved",null],
      ["Tracking area code (TAC)","trackingAreaCode","51,870","9,728"],
      ["Cell identity (ECI)","cellIdentity","2,955,601","2,839,346"],
      ["Cell access","cellBarred","Not barred","Not barred"],
      ["Intra-frequency reselection","intraFreqReselection","Allowed","Allowed"],
      ["Closed subscriber group","csg-Indication","No","No"],
    ]],
    ["Cell selection", [
      ["Minimum receive level","q-RxLevMin","−126 dBm","−124 dBm"],
      ["UE power limit","p-Max","23 dBm","23 dBm"],
      ["LTE band","freqBandIndicator","B25","B3"],
    ]],
    ["SI scheduling", [
      ["SIB2 broadcast period","si-Periodicity","320 ms","320 ms"],
      ["First SI message mapping","sib-MappingInfo","SIB2 (implicit)","SIB2 (implicit)"],
      ["SIB3 broadcast period","si-Periodicity","320 ms","320 ms"],
      ["Second SI message mapping","sib-MappingInfo","SIB3","SIB3"],
      ["SI window","si-WindowLength","20 ms","20 ms"],
      ["System information value tag","systemInfoValueTag","19","16"],
    ]],
    ["Selection extensions", [
      ["Non-critical extension container","nonCriticalExtension.nonCriticalExtension","Empty",{ label: "v920", description: "Cell selection v920" }],
      ["Minimum receive quality","q-QualMin-r9",null,"−24 dB"],
      ["Receive quality offset","q-QualMinOffset-r9",null,"7 dB"],
    ]],
  ],
  SIB2: [
    ["Random access", [
      ["Random access preambles","numberOfRA-Preambles","52","52"],
      ["Group A preambles","sizeOfRA-PreamblesGroupA","44","44"],
      ["Group A message size threshold","messageSizeGroupA","56 bits","56 bits"],
      ["Group B power offset","messagePowerOffsetGroupB","5 dB","5 dB"],
      ["Preamble power ramp","powerRampingStep","2 dB","2 dB"],
      ["Initial preamble target power","preambleInitialReceivedTargetPower","−100 dBm","−100 dBm"],
      ["Max preamble transmissions","preambleTransMax","20","20"],
      ["RA response window","ra-ResponseWindowSize","10 ms","10 ms"],
      ["Contention resolution timer","mac-ContentionResolutionTimer","64 ms","64 ms"],
      ["Maximum Msg3 transmissions","maxHARQ-Msg3Tx","1","1"],
    ]],
    ["Broadcast and paging", [
      ["SI modification period coefficient","modificationPeriodCoeff","2","2"],
      ["Default paging cycle","defaultPagingCycle","1.28 s","1.28 s"],
      ["Paging resource parameter","nB","T","T"],
    ]],
    ["PRACH", [
      ["PRACH root sequence index","rootSequenceIndex","730","76"],
      ["PRACH configuration index","prach-ConfigIndex","48 · Format 3","63 · Format 3"],
      ["PRACH high-speed flag","highSpeedFlag","false","false"],
      ["Zero correlation zone index","zeroCorrelationZoneConfig","0","0"],
      ["PRACH frequency offset","prach-FreqOffset","9 RB","9 RB"],
    ]],
    ["PDSCH", [
      ["Reference signal power","referenceSignalPower","28 dBm","22 dBm"],
      ["PDSCH power ratio index","p-b","0","0"],
    ]],
    ["PUSCH", [
      ["Hopping subbands","n-SB","2","2"],
      ["PUSCH hopping mode","hoppingMode","Inter-subframe","Inter-subframe"],
      ["PUSCH hopping offset","pusch-HoppingOffset","1 RB","1 RB"],
      ["Uplink 64-QAM enabled","enable64QAM","No","No"],
      ["Reference group hopping","groupHoppingEnabled","Off","Off"],
      ["PUSCH group assignment","groupAssignmentPUSCH","0","0"],
      ["Reference sequence hopping","sequenceHoppingEnabled","Off","Off"],
      ["PUSCH reference cyclic shift","cyclicShift","0","0"],
    ]],
    ["PUCCH and SRS", [
      ["PUCCH cyclic shift spacing","deltaPUCCH-Shift","2","1"],
      ["PUCCH CQI resource blocks","nRB-CQI","0","1"],
      ["PUCCH mixed RB cyclic shifts","nCS-AN","4","0"],
      ["PUCCH ACK/NACK offset","n1PUCCH-AN","60","120"],
      ["Common SRS configuration","soundingRS-UL-ConfigCommon","Released","Released"],
    ]],
    ["Uplink power control", [
      ["PUSCH nominal power parameter","p0-NominalPUSCH","24 dBm","24 dBm"],
      ["Path loss compensation factor","alpha","1","1"],
      ["PUCCH nominal power parameter","p0-NominalPUCCH","−96 dBm","−96 dBm"],
      ["PUCCH format 1 power offset","deltaF-PUCCH-Format1","0 dB","0 dB"],
      ["PUCCH format 1b power offset","deltaF-PUCCH-Format1b","3 dB","3 dB"],
      ["PUCCH format 2 power offset","deltaF-PUCCH-Format2","0 dB","0 dB"],
      ["PUCCH format 2a power offset","deltaF-PUCCH-Format2a","0 dB","0 dB"],
      ["PUCCH format 2b power offset","deltaF-PUCCH-Format2b","0 dB","0 dB"],
      ["Msg3 power offset","deltaPreambleMsg3","12 dB","12 dB"],
      ["Uplink cyclic prefix","ul-CyclicPrefixLength","Normal","Normal"],
      ["PUCCH format 3 power offset","deltaF-PUCCH-Format3-r10","−1 dB","−1 dB"],
      ["PUCCH format 1b CS power offset","deltaF-PUCCH-Format1bCS-r10","1 dB","1 dB"],
    ]],
    ["UE timers and counters", [
      ["RRC connection timer (T300)","t300","1,000 ms","1,000 ms"],
      ["Re-establishment timer (T301)","t301","600 ms","600 ms"],
      ["Radio link failure timer (T310)","t310","200 ms","500 ms"],
      ["Out-of-sync indications (N310)","n310","6","6"],
      ["Cell selection timer (T311)","t311","3,000 ms","3,000 ms"],
      ["In-sync indications (N311)","n311","3","1"],
    ]],
    ["Frequency and time alignment", [
      ["Uplink bandwidth","ul-Bandwidth","5 MHz (25 RB)","5 MHz (25 RB)"],
      ["Spectrum emission index","additionalSpectrumEmission","1","1"],
      ["Common time alignment timer","timeAlignmentTimerCommon","Infinite","Infinite"],
    ]],
  ],
  SIB3: [
    ["Reselection and mobility", [
      ["Reselection hysteresis","q-Hyst","1 dB","3 dB"],
      ["Mobility evaluation timer","t-Evaluation",null,"30 s"],
      ["Normal mobility hysteresis timer","t-HystNormal",null,"60 s"],
      ["Cell changes for medium mobility","n-CellChangeMedium",null,"1"],
      ["Cell changes for high mobility","n-CellChangeHigh",null,"1"],
      ["Hysteresis offset · medium mobility","q-HystSF.sf-Medium",null,"−4 dB"],
      ["Hysteresis offset · high mobility","q-HystSF.sf-High",null,"−2 dB"],
    ]],
    ["Serving frequency", [
      ["Inter-frequency search threshold","s-NonIntraSearch","0 dB","0 dB"],
      ["Low serving cell threshold","threshServingLow","0 dB","12 dB"],
      ["Serving frequency priority","cellReselectionPriority","0","0"],
    ]],
    ["Intra-frequency reselection", [
      ["Intra-freq. minimum Rx level","q-RxLevMin","−126 dBm","−124 dBm"],
      ["UE power limit","p-Max","23 dBm","23 dBm"],
      ["Intra-frequency search threshold","s-IntraSearch","54 dB","54 dB"],
      ["Allowed measurement bandwidth","allowedMeasBandwidth","5 MHz (25 RB)","5 MHz (25 RB)"],
      ["Neighbour antenna port 1 indication","presenceAntennaPort1","false","false"],
      ["Neighbour cell configuration","neighCellConfig",
        { label: "01", description: "No neighbour MBSFN subframes" },
        { label: "00 (inferred)", description: "Different MBSFN allocation reported in the decoded text" }],
      ["E-UTRA reselection timer","t-ReselectionEUTRA","0 s","0 s"],
      ["Timer scale · medium mobility","t-ReselectionEUTRA-SF.sf-Medium",null,"0.25"],
      ["Timer scale · high mobility","t-ReselectionEUTRA-SF.sf-High",null,"0.25"],
    ]],
    ["Release 9 extensions", [
      ["Intra-freq. search power threshold","s-IntraSearchP-r9",null,"54 dB"],
      ["Intra-freq. search quality threshold","s-IntraSearchQ-r9",null,"28 dB"],
      ["Inter-freq. search power threshold","s-NonIntraSearchP-r9",null,"58 dB"],
      ["Inter-freq. search quality threshold","s-NonIntraSearchQ-r9",null,"25 dB"],
      ["Minimum receive quality (Rel. 9)","q-QualMin-r9",null,"−30 dB"],
      ["Low serving cell quality threshold","threshServingLowQ-r9",null,"1 dB"],
    ]],
  ],
};

export function setupSibPanel(panel) {
  const buttons = [...panel.querySelectorAll('[data-sib-block]')];
  const scroller = panel.querySelector('.sib-table-scroll');
  const table = panel.querySelector('.sib-table');
  const missingLabels = ['Not signaled in this message', 'Not reported in the public decode'];

  function selectBlock(button) {
    const block = button.dataset.sibBlock;
    for (const choice of buttons) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }
    table.setAttribute('aria-label', block + ' broadcast parameters');
    for (const body of [...table.tBodies]) body.remove();

    for (const [group, fields] of profiles[block]) {
      const body = table.createTBody();
      const heading = document.createElement('th');
      heading.scope = 'rowgroup';
      heading.colSpan = 3;
      heading.textContent = group;
      const headingRow = body.insertRow();
      headingRow.className = 'sib-group';
      headingRow.append(heading);

      for (const [label, field, us, nz] of fields) {
        const row = body.insertRow();
        const parameter = document.createElement('th');
        parameter.scope = 'row';
        parameter.textContent = label;
        parameter.title = field;
        row.append(parameter);

        for (const [column, value] of [us, nz].entries()) {
          const cell = row.insertCell();
          if (value === null) {
            cell.textContent = '—';
            cell.className = 'sib-unavailable';
            cell.title = missingLabels[column];
            cell.setAttribute('aria-label', missingLabels[column]);
          } else if (typeof value === 'string') {
            cell.textContent = value;
          } else {
            cell.textContent = value.label;
            cell.title = value.description;
          }
        }
      }
    }
    scroller.scrollTop = 0;
  }

  for (const button of buttons) {
    button.addEventListener('click', () => selectBlock(button));
  }
  selectBlock(buttons[0]);
}
