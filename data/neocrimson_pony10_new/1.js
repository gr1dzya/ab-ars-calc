var lines = lines || {};
lines['neocrimson_pony10_new'] = lines['neocrimson_pony10_new'] || {};
lines['neocrimson_pony10_new']['config'] = {
    wagonCount: 4,
};
lines['neocrimson_pony10_new']['1'] = [
  {
    name: 'Братеево',
    arsDrawBreakpoint: 13,
    arsAllSteps: false,
    tStay: 30,
    K: 1.5,
    interval: 40,
    modes: {
      0: 'H',
      43: '0',
      379: 'H',
      550: '0',
      977: 'T'
    },
    joints: [
      { x: -48 + 12.5 - 25, name: '3075', limit: 0 },
      { x: -48 + 12.5 + 25, name: '3077', limit: 40, gmod: { Kanava: true }, later: { 40: 3 } },
      { x: 2 + 25, name: '3079', limit: 40, gmod: { Kanava: true }, later: { 40: 2 } },
      { x: 2 + 25 + 50, name: '2911', limit: 60, later: { 40: 2, 60: 1 }, gmod: { Routes: [{NextSignal: " "}] } },
      { x: 2 + 25 + 50 + 37.5, name: '2913', limit: 60, later: { 40: 1 }, gmod: { RouteNumber: "1" } },
      { x: 2 + 25 + 50 + 37.5 + 50, name: '2915', limit: 60, later: { 40: 1 } },
      { x: 2 + 25 + 50 + 37.5 + 37.5 + 87.5, name: '2917', limit: 60 },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 50 - 62.5 - 75 - 100 - 137.5 - 137.5, name: '2919', limit: 80 },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 50 - 62.5 - 75 - 100 - 137.5, name: '2963', limit: 80, later: { 80: 1 } },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 50 - 62.5 - 75 - 100, name: '2965', limit: 80 },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 50 - 62.5 - 87.5, name: '2967', limit: 70 },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 50 - 62.5, name: '2969', limit: 60, later: { 40: 1 } },
      { x: 2 + 1075 - 37.5 - 50 - 50 - 62.5, name: '2971', limit: 60 },
      { x: 2 + 1075 - 37.5 - 50 - 50, name: '2973', limit: 60 },
      { x: 2 + 1075 - 37.5 - 50, name: '2975', limit: 60 },
      { x: 2 + 1075 - 37.5 - 12.5, name: '2977', limit: 60, gmod: { Left: true } },
      { x: 2 + 1075, name: '2979', limit: 60, later: { 60: -1 }, gmod: { Left: true } },
      { x: 2 + 1075 + 37.5 + 12.5, name: '2811', limit: 40 },
      { x: 2 + 1075 + 37.5 + 50, name: '2813', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 12.5, name: '2815', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50, name: '2817', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50 + 37.5, name: '2819', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5, name: '2821', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5 + 37.5, name: '2823', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5 + 37.5 + 1, name: '2825', limit: 0 },
      { x: 2 + 1075 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5 + 37.5 + 1 + 1, name: '35', limit: 0 },
    ],
    signals: [
      { joint: '2911', name: 'БР-2901м', lenses:  'BWYGRwM', autostop: 3, guard: 60, noRY: true,  y: '2919', g: 'NEXT_y', 
        gmod: { 
          SignalType: 8, LetterK: true, Pole: 1, PogashenieLights: ['B', [2, 3]],
          Routes: [
            { noPogashenie: true }, 
            { RouteName: "BR1-1", Manual: true, PRou: "1", NextSignal: "*", Lights: "5-5-5-5-5-3-3-3-4", ARSCodes: "222226", Switches: "BR3+,BR1+" },
            { RouteName: "BR1-V", Manual: true, PRou: "V", NextSignal: "*", Lights: "5-5-5-5-5-2", ARSCodes: "222226", Switches: "BR3+,BR1+" },
          ]
        } 
      },      
      { joint: '2917', name:   '2903м',  lenses:   'YYGR',   autostop: 3, guard: 60, service: 60, y: '2967', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { SignalType: 8, LetterK: true, Pole: 1 } },      
      { joint: '2963', name:   '2905',   lenses:   'YYGR',   autostop: 3, guard: 80, service: 25, y: '2973', yg: 'NEXT_y', g: 'NEXT_yg', shift: 16, gmod: { SignalType: 8, LetterK: true, Pole: 1, Krons: "L" } },      
      { joint: '2965', name:   '2907',   lenses:   'YYGR',   autostop: 3, guard: 79, service: 25, y: '2975', yg: 'NEXT_y', g: 'NEXT_g', gmod: { SignalType: 8, LetterK: true, Pole: 1, Krons: "L" } },      
      { joint: '2969', name: 'ПН-2909',  lenses:  'YYGRw',   autostop: 1, guard: 60, service: 25, y: '2979', g: 'NEXT_y', gmod: { SignalType: 8, Street: true, Pole: 3, Krons: "L" } },      
      { joint: '2973', name: 'ПН-2911',  lenses:  'BYGRw',   autostop: 1, guard: 59, y: '2813', g: '2825', gmod: { SignalType: 8, Street: true, Pole: 3, PogashenieLights: ['B', [1], false, 1] } },      
      { joint: '2811', name: 'ПН-2801М', lenses: 'X', guard: 34, autostop: 3 },    
    ],
  },
  {
    name: 'Пионерская',
    interval: 40,
    arsDrawBreakpoint: 11,
    arsAllSteps: false,
    tStay: 30,
    K: 1.5,
    modes: {
      0: 'H',
      75: '0',
      606: 'T'
    },
    joints: [
      { x: 6.55, name: '2979', limit: 0 },
      { x: 6.55 + 37.5 + 12.5, name: '2811', limit: 60, later: { 60: 1 } },
      { x: 6.55 + 37.5 + 50, name: '2813', limit: 60, later: { 40: 2 }, gmod: { RouteNumber: "1", Reducere: "PN3-" } },
      { x: 6.55 + 37.5 + 50 + 25 + 12.5, name: '2815', limit: 60, later: { 40: 1 }, gmod: { Reducere: "PN3-" } },
      { x: 6.55 + 37.5 + 50 + 25 + 50, name: '2817', limit: 60, later: { 40: 1 }, gmod: { Reducere: "PN3-" } },
      { x: 6.55 + 37.5 + 50 + 25 + 50 + 37.5, name: '2819', limit: 60 },
      { x: 6.55 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5, name: '2821', limit: 60 },
      { x: 6.55 + 37.5 + 50 + 25 + 50 + 37.5 + 37.5 + 37.5, name: '2823', limit: 60 },
      { x: 700 - 6 - 50 - 100 - 125 - 75, name: '2825', limit: 60 },
      { x: 700 - 6 - 50 - 100 - 125, name: '35', limit: 60 },
      { x: 700 - 6 - 50 - 100, name: '33д', limit: 60 },
      { x: 700 - 6 - 50, name: '33', limit: 60, gmod: { Kanava: true } },
      { x: 700 - 6, name: '31', limit: 60, gmod: { Kanava: true } },
      { x: 700 - 6 + 50, name: '29', limit: 40 },
      { x: 700 - 6 + 50 + 75, name: '27', limit: 0 },
      { x: 700 - 6 + 50 + 75 + 125, name: '27а', limit: 0 },
    ],
    signals: [   
      { joint: '2811', name: 'ПН-35ДМ',  lenses: 'BWY-YGR-M-W',  guard: 34, autostop: 3, y: '2825', yg: 'NEXT_y', g: 'NEXT_yg', 
        gmod: { 
          SignalType: 7, Pole: 3, PogashenieLights: ['B', [1,3], true],
          Routes: [
            { RouteName: "PN1-1", Switches: "PN3+" },
            { RouteName: "PN1P", Switches: "PN3+", Lights: "6-64", ARSCodes: "200004", NextSignal: "*", Manual: true },
            { RouteName: "PN1-V", Switches: "PN3+", Lights: "6-64-64-64-64-64-64-64-2", ARSCodes: "200004446", NextSignal: "*", Manual: true, PRou: "V" },
            { Switches: "PN3-", Lights: "6", ARSCodes: "2" },
          ]
        } 
      },   
      { joint: '2819', name: '35',  lenses: 'YGR',  autostop: 3, guard: 60, service: 25, y: '35', g: 'NEXT_y', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { SignalType: 7 } },        
      { joint: '2823', name:'1033', lenses: 'YYGR', autostop: 3, guard: 60, service: 25, y: '33д',g: 'NEXT_y', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { SignalType: 8, LetterK: true, Pole: 1, Krons: "L" } },        
      { joint: '2825', name: '33',  lenses: 'YYGR', autostop: 1, guard: 60, service: 25, y: '33', g: 'NEXT_y', yg: 'NEXT_y', g: 'NEXT_g',  gmod: { SignalType: 8, LetterK: true, Pole: 1, Krons: "L" } },        
      { joint:  '35',  name: '31',  lenses: 'YGR',  autostop: 1, guard: 60, service: 25, y: '31', g: 'NEXT_g', gmod: { LetterK: true, Pole: 1, Led: true } },
      { joint: '33д',  name: '29',  lenses: 'YGR',  autostop: 1, guard: 60, g: '29', left: true, gmod: { LetterK: true, Pole: 1, OW: "[-7 0 -5]", Led: true } },
      { joint: '29',  name: '27М',  lenses: 'X', guard: 35, autostop: 3 },
    ],
  },
  {
    name: 'Литиевая',
    interval: 44,
    arsAllSteps: false,
    arsDrawBreakpoint: 7,
    tStay: 30,
    K: 1,
    modes: {
      0: 'H',
      200: '0',
      1116: 'T',
    },
    joints: [
      { x: -6.25, name: '31', limit: 0, gmod: { Kanava: true } },
      { x: -6.25 + 50, name: '29', limit: 60, later: { 60: 1 } },
      { x: -6.25 + 50 + 75, name: '27', limit: 70, later: { 40: 2, 60: 1, 70: 1 } },
      { x: -6.25 + 50 + 75 + 125, name: '27а', limit: 80, later: { 40: 1 } },
      { x: 1231.25 - 62.5 - 75 - 75 - 12.5 - 150 - 150 - 262.5, name: '27б', limit: 80 },
      { x: 1231.25 - 62.5 - 75 - 75 - 12.5 - 112.5 - 150 - 125, name: '27в', limit: 80 },
      { x: 1231.25 - 62.5 - 75 - 75 - 12.5 - 112.5 - 150, name: '25д', limit: 80 },
      { x: 1231.25 - 62.5 - 75 - 75 - 12.5 - 112.5, name: '25да', limit: 70 },
      { x: 1231.25 - 62.5 - 75 - 75 - 12.5, name: '25', limit: 70 },
      { x: 1231.25 - 62.5 - 75, name: '23', limit: 60 },
      { x: 1231.25 - 62.5, name: '21', limit: 60 },
      { x: 1231.25, name: '19д', limit: 60, gmod: { Kanava: true } },
      { x: 1231.25 + 62.5, name: '19', limit: 40 },
      { x: 1231.25 + 62.5 + 75, name: '17', limit: 0 },
      { x: 1231.25 + 62.5 + 75 + 87.5, name: '17а', limit: 0 },
    ],
    signals: [
      { joint: '29',  name: '27М', lenses: 'ZY-GR', autostop: 3, guard: 35, service: 80,             y: '27в', g: 'NEXT_y', gmod: { LetterK: true, Krons: "MM", Pole: 1, Led: true } },
      { joint: '27б', name: '1025',lenses:  'YYGR', autostop: 3, guard: 80, service: 80, left: true, y: '25да', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { SignalType: 8, LetterK: true, Pole: 1, OW: "[-7 0 -5]" } },
      { joint: '25д', name:  '25', lenses: 'YY-GR', autostop: 3, guard: 80, service: 35,             y: '25', yg: 'NEXT_y', g: 'NEXT_yg', shift: 21, gmod: { LetterK: true, Led: true, Krons: "MM" } },
      { joint: '25да',name: '23',  lenses: 'YY-GR', autostop: 3, guard: 70, service: 35,             y: '23', yg: 'NEXT_y', g: 'NEXT_yg', shift: 21, gmod: { LetterK: true, Led: true, Krons: "MM" } },
      { joint: '25',  name: '21',  lenses: 'YY-GR', autostop: 1, guard: 70, service: 35, left: true, y: '21', yg: 'NEXT_y', shift: 18, gmod: { LetterK: true, Led: true, Pole: 1, OW: "[-6.5 0 -5]" } },
      { joint: '23',  name: '1019',lenses: 'YYGR',  autostop: 1, guard: 60, service: 35, left: true, y: '19д', yg: 'NEXT_yg', gmod: { SignalType: 8, LetterK: true, Pole: 1, OW: "[-3.5 0 -5]" } },
      { joint: '21',  name: '19',  lenses: 'YY-GR', autostop: 1, guard: 59, yg: '19',    left: true, gmod: { LetterK: true, Krons: "MM", OW: "[-6.5 0 -10]", Led: true } },
      { joint: '19',  name: 'МТ-17', lenses: 'X', guard: 35, autostop: 3 },
    ]
  },
  {
    name: 'Метростроителей',
    interval: 44,
    arsAllSteps: false,
    arsDrawBreakpoint: 9,
    tStay: 25,
    K: 1,
    modes: {
      0: 'H',
      140: '0',
      1377: 'T'
    },
    joints: [
      { x: 0.25, name: '19д', limit: 0, gmod: { Kanava: true } },
      { x: 0.25 + 62.5, name: '19', limit: 60, later: { 60: 4 } },
      { x: 0.25 + 62.5 + 75, name: '17', limit: 60, later: { 40: 3, 60: 3 }, gmod: { Reducere: "MT3-" } },
      { x: 0.25 + 62.5 + 75 + 87.5, name: '17а', limit: 60, later: { 40: 3, 60: 3 }, gmod: { Reducere: "MT3-" } },
      { x: 0.25 + 62.5 + 75 + 87.5 + 175, name: '17б', limit: 60, later: { 40: 2, 60: 1 } },
      { x: 0.25 + 62.5 + 75 + 87.5 + 175 + 87.5, name: '17в', limit: 80, gmod: { RouteNumber: "F", Reducere: "MT3-" } },
      { x: 0.25 + 62.5 + 75 + 87.5 + 200 + 200 - 12.5 - 12.5 - 12.5, name: '15', limit: 80 },
      { x: 0.25 + 62.5 + 75 + 87.5 + 200 + 200 - 12.5 - 12.5 + 50, name: '15а', limit: 80 },
      { x: 0.25 + 62.5 + 75 + 87.5 + 200 + 150 + 350, name: '673', limit: 80 },
      { x: 1484 - 8.75 + 12.5 - 62.5 - 225 - 137.5, name: '673а', limit: 80 },
      { x: 1484 - 8.75 + 12.5 - 62.5 - 225, name: '671', limit: 80 },
      { x: 1484 - 8.75 + 12.5 - 62.5 - 100, name: '669д', limit: 80 },
      { x: 1484 - 8.75 + 12.5 - 62.5, name: '669', limit: 70 },
      { x: 1484 - 8.75 + 12.5, name: '667', limit: 60, gmod: { Kanava: true } },
      { x: 1484 - 8.75 + 12.5 + 50, name: '667а', limit: 40 },
      { x: 1484 - 8.75 + 12.5 + 50 + 62.5, name: '677', limit: 0 },
      { x: 1484 - 8.75 + 12.5 + 50 + 50 + 75, name: '665', limit: 0 },
      { x: 1484 - 8.75 + 12.5 + 50 + 50 + 75 + 50, name: '665а', limit: 0 },
    ],
    signals: [
      { joint: '19',  name: 'МТ-17М', lenses: 'ZWY-YGR-Zw', autostop: 3, guard: 35, service: 60, y: '17в', yg: 'NEXT_g', 
        gmod: { 
          LetterK: true, Krons: "LNSMN", LensesStr: 'XWY-F-P-YGR-XW', Pole: 3,
          Routes: [
            { RouteName: "MT1-1", PRou: "1" },
            { RouteName: "MT1-V", Manual: true, NextSignal: "*", Switches: "MT1+,MT3+", PRou: "F", EnRou: true, ARSCodes: "204", Lights: "6-64-64-64-64-64-2" },
            { RouteName: "MT1P", Manual: true, NextSignal: "*", ARSCodes: "204", Lights: "6-64" },
            { RouteName: "PTO-1", Manual: true, NextSignal: "*", Switches: "MT1+,MT3-", PRou: "P", EnRou: true, ARSCodes: "204", Lights: "6-64-64-64-64-64-2" },
          ]
        } 
      },
      { joint: '17б', name: 'МТ-15',  lenses: 'WG-Rw-M',  autostop: 3, guard: 60, service: 60, noRY: true, g: '15а', 
        gmod: { 
          LetterK: true, Krons: "MMN", ColorLens: true, PogashenieLights: ['G'],
          Routes: [
            { RouteName: "MT1-1", Switches: "MT1+,MT3+", PRou: "1" },
            { Switches: "MT3-", ARSCodes: "2", Lights: "3" },
            { Switches: "MT5-", ARSCodes: "2", Lights: "3" },
            { Switches: "MT7-", ARSCodes: "2", Lights: "3" },
            { RouteName: "MT1-V", Manual: true, NextSignal: "*", Switches: "MT1+,MT3+", PRou: "F", EnRou: true, ARSCodes: "2224", Lights: "3-3-3-1" },
            { RouteName: "PTO-1", Manual: true, NextSignal: "MTFIX19", Switches: "MT1+,MT3-", PRou: "P", EnRou: true, ARSCodes: "2224", Lights: "3-3-3-1" },
          ]
        } 
      },
      { joint: '15',  name: 'МТ-673', lenses: 'YG-Rw',  autostop: 3, guard: 80, service: 80, left: true, y: '673а', yg: 'NEXT_y', g: 'NEXT_yg', 
        gmod: { 
          Krons: "LL", LetterK: true, OnPoleZ: 10, PogashenieLights: ['G', [1], false, 1],
          Routes: [
            { RouteName: "MT1-1", Switches: "MT5+,MT7+" },
            { Switches: "MT5-", ARSCodes: "2", Lights: "3" },
            { Switches: "MT7-", ARSCodes: "2", Lights: "3" },
            { RouteName: "MT1-V", Manual: true, NextSignal: "RCST13FIX3", ARSCodes: "24", Lights: "3-31" }
          ]
        } 
      }, //OW: "[4.5 0 16]"
      { joint: '673',  name:  '671',  lenses:  'YGR',   autostop: 3, guard: 80, service: 35, y: '671',  yg: 'NEXT_y', g: 'NEXT_yg', gmod: { OW: "[-7.5 0 -5]", Krons: "MM", Reducere: "MT5-" } },
      { joint: '673а', name: '1669',  lenses: 'YYGR',   autostop: 3, guard: 80, service: 35, y: '669д', yg: 'NEXT_y', g: 'NEXT_g', gmod: { SignalType: 8, OW: "[-5.5 0 -5]"} },
      { joint: '671',  name:  '669',  lenses:  'YGR',   autostop: 1, guard: 80, service: 35, y: '669',   g: 'NEXT_g', gmod: { OW: "[-6.5 0 -5]", Krons: "MM" } },
      { joint: '669д', name:  '667',  lenses:  'YGR',   autostop: 1, guard: 70, g: '667а', shift: 10, gmod: { OW: "[-6.5 0 -5]", Krons: "MM" } },
      { joint: '667а', name:  '665М', lenses:   'x',    autostop: 3, guard: 35 },
    ]
  },
  {
    name: 'Славутич',
    interval: 44,
    arsAllSteps: false,
    arsDrawBreakpoint: 8,
    tStay: 25,
    K: 1,
    modes: {
      0: 'H',
      102: '0',
      562: 'H',
      862: '0',
      1777: 'T'
    },
    joints: [
      { x: -8.75 + 12.5, name: '667', limit: 0, gmod: { Kanava: true } },
      { x: -8.75 + 12.5 + 50, name: '667а', limit: 60, later: { 60: 1 } },
      { x: -8.75 + 12.5 + 50 + 62.5, name: '677', limit: 60, later: { 40: 2, 60: 2 } },
      { x: -8.75 + 12.5 + 50 + 50 + 75, name: '665', limit: 60, later: { 40: 2, 60: 2 } },
      { x: -8.75 + 12.5 + 50 + 50 + 75 + 50, name: '665а', limit: 60, later: { 40: 2, 60: 2 } },
      { x: -8.75 + 12.5 + 50 + 50 + 75 + 50 + 275, name: '663', limit: 60, later: { 40: 1, 60: 1 } },
      { x: -8.75 + 12.5 + 50 + 50 + 75 + 50 + 275 + 275, name: '663а', limit: 80 },
      { x: -8.75 + 12.5 + 50 + 50 + 75 + 50 + 275 + 275 + 225, name: '661', limit: 80 },
      { x: 1944 - 2.75 - 75 - 75 - 75 - 87.5 - 150 - 150, name: '661а', limit: 80 },
      { x: 1944 - 2.75 - 75 - 75 - 75 - 87.5 - 150, name: '661б', limit: 80 },
      { x: 1944 - 2.75 - 75 - 75 - 75 - 87.5, name: '659', limit: 80 },
      { x: 1944 - 2.75 - 75 - 75 - 75, name: '659а', limit: 80 },
      { x: 1944 - 2.75 - 75 - 62.5, name: '657', limit: 80 },
      { x: 1944 - 2.75 - 62.5, name: '655', limit: 70 },
      { x: 1944 - 2.75, name: '653д', limit: 60, gmod: { Kanava: true, Routes: [{},{Switches: "FN1-", ARSCodes: "0", NextSignal: "RCST13FIX3"}] } },
      { x: 1944 - 2.75 + 62.5, name: '653', limit: 40 },
      { x: 1944 - 2.75 + 62.5 + 75, name: '651', limit: 0 },
      { x: 1944 - 2.75 + 62.5 + 75 + 75, name: '651а', limit: 0 },
    ],
    signals: [
      { joint: '667а', name:  '665М',  lenses: 'ZY-GR', autostop: 3, guard: 35, service: 35, g: '665а', gmod: { OW: "[-1.5 0 -10]", LetterK: true, Krons: "MM" }, left: true },
      { joint: '665а', name:  '663',   lenses:  'GR',   autostop: 1, guard: 80, service: 80, g: '663а', gmod: { OW: "[-7 0 -15]", LetterK: true, Krons: "M" } },
      { joint: '663а', name:  '661',   lenses:  'YGR',  autostop: 3, guard: 80, service: 80, y: '661б', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { Pole: 1 } },
      { joint: '661а', name:  '659',   lenses: 'YY-GR', autostop: 3, guard: 80, service: 35, y: '659а', yg: 'NEXT_y', g: 'NEXT_yg' },
      { joint: '661б', name: 'ФН-657М',lenses:'ZYY-GRw',autostop: 3, guard: 80, service: 35, y: '657', yg: 'NEXT_y', g: 'NEXT_yg' },
      { joint: '659',  name: 'ФН-655', lenses: 'YG-Rw', autostop: 1, guard: 80, service: 35, y: '655', yg: 'NEXT_y', g: 'NEXT_g' },
      { joint: '659а', name: 'ФН-653Д',lenses: 'YYGRw', autostop: 1, guard: 80, service: 35, y: '653д', g: 'NEXT_y', gmod: { SignalType: 8, Pole: 1, ColorLens: true } },
      { joint: '657',  name: 'ФН-653', lenses: 'YG-Rw', autostop: 1, guard: 80, y: '653', g: '651', shift: 20, gmod: { Pole: 1, ColorLens: true, Routes: [{ PogashenieLights: "3-2" }] } },
      { joint: '653',  name: 'ФН-651М',lenses:   'x',   autostop: 3, guard: 35 },
      { joint: '655', name: 'ОП', lenses: 'XR', autostop: 3, back: true, row: 3.7, gmod: { name: 'FNOP', Letter: "OP", DTM: true, noPogashenie: true } },
    ]
  },
  {
    name: 'Фауна',
    interval: 44,
    arsAllSteps: false,
    tStay: 25,
    K: 1,
    arsDrawBreakpoint: 7,
    modes: {
      0: 'H',
      140: '0',
      1726: 'T'
    },
    joints: [
      { x: -2.75, name: '653д', limit: 0, gmod: { Kanava: true } },
      { x: -2.75 + 62.5, name: '653', limit: 60, later: { 60: 1 } },
      { x: -2.75 + 62.5 + 75, name: '651', limit: 60, later: { 40: 1, 60: 1 }, gmod: { RouteNumber: "1", Routes: [{  }, { Switches: "FN1-", ARSCodes: "4" }] } },
      { x: -2.75 + 62.5 + 75 + 75, name: '651а', limit: 60, later: { 40: 2, 60: 1 } },
      { x: -2.75 + 62.5 + 75 + 75 + 200, name: '649', limit: 60, later: { 40: 1 } },
      { x: -2.75 + 62.5 + 75 + 75 + 200 + 250 + 25, name: '649а', limit: 80 },
      { x: -2.75 + 62.5 + 75 + 75 + 200 + 250 + 250 + 75, name: '647', limit: 80 },
      { x: -2.75 + 62.5 + 75 + 75 + 200 + 250 + 250 + 350 + 50, name: '647а', limit: 80 },
      { x: 1784.75 - 25 - 62.5 - 75 - 100 - 125 + 25, name: '645', limit: 80 },
      { x: 1784.75 - 25 - 62.5 - 75 - 100 - 12.5, name: '643', limit: 80 },
      { x: 1784.75 - 25 - 62.5 - 75 - 100 - 12.5 + 87.5, name: '643а', limit: 80 },
      { x: 1784.75 - 25 - 62.5 - 75 + 50, name: '641', limit: 70 },
      { x: 1784.75 - 25 - 25, name: '639', limit: 60 },
      { x: 1784.75 - 12.5, name: '637д', limit: 60, gmod: { Kanava: true, Routes: [{},{Switches: "ST1-", ARSCodes: "0", NextSignal: "RCST13FIX3"}] } },
      { x: 1784.75 - 25 + 62.5, name: '637', limit: 40 },
      { x: 1784.75 - 25 + 62.5 + 75, name: '635', limit: 40, gmod: { Routes: [{}, {Switches:"ST1-", ARSCodes:"4"}] } },
      { x: 1784.75 - 25 + 62.5 + 75 + 87.5, name: '635а', limit: 40, later: { 40: -1 } },
      { x: 1784.75 - 25 + 62.5 + 75 + 87.5 + 50, name: '635б', limit: 0 },
    ],
    signals: [
      { joint: '653',  name: 'ФН-651М',lenses:  'ZWY-GRw',   autostop: 3, guard: 35, service: 35, g: '651а', 
        gmod: { 
            PogashenieLights: ['G', [1], true], LensesStr: "XWY-13-GRW", Krons: "LN",
            Routes: [
                {   RouteName: "FN1-1", Switches: "FN1+" }, 
                {
                    Switches: "FN1-,FN3+", Lights: "5", ARSCodes: "2", EnRou: true, PRou: "3"
                },
                {
                    RouteName: "FN1-3", NextSignal: "FNFIX3", Manual: true, 
                    Switches: "FN1-,FN3+", Lights: "5-5-5-5-2", ARSCodes: "22224" 
                },
                {   RouteName: "FN1P", Lights: "5-53", Switches: "FN1+", ARSCodes: "24", NextSignal: "*", Manual: true }
            ]
        }  },
      { joint: '651а', name:  '649',   lenses:    'YGR',     autostop: 3, guard: 60, service: 60, g: '649а' },
      { joint: '649а', name:  '647',   lenses:   'ZYG-RZ',   autostop: 3, guard: 80, service: 80, y: '647', g: 'NEXT_y' },
      { joint: '647',  name:  '645',   lenses: 'ZZY-YGR-ZZ', autostop: 3, guard: 80, service: 80, y: '645', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { Krons: "LLD" } },
      { joint: '647а', name:  '643',   lenses:   'YY-GR',    autostop: 3, guard: 80, service: 35, y: '643а', yg: 'NEXT_y', g: 'NEXT_yg', shift: 20 },
      { joint: '645',  name: 'СТ-641М',lenses:  'ZYY-GRw',   autostop: 1, guard: 80, service: 35, y: '641', yg: 'NEXT_y', g: 'NEXT_yg' },
      { joint: '643',  name: 'СТ-639', lenses:   'YG-Rw',    autostop: 1, guard: 80, service: 35, y: '639', yg: 'NEXT_y', g: 'NEXT_g' },
      { joint: '643а', name: 'СТ-637Д',lenses:   'YYGRw',    autostop: 1, guard: 70, service: 35, y: '637д', g: 'NEXT_yg', gmod: { SignalType: 8, Pole: 1, ColorLens: true } },
      { joint: '641',  name: 'СТ-637', lenses:   'YYG-Rw',   autostop: 1, guard: 70, yg: '637', shift: 15, gmod: { Pole: 1, ColorLens: true, PogashenieLights: ['G'] } },
      { joint: '637',  name: 'СТ-635', lenses:  'WZY-ZRW',   guard: 35, autostop: 3, 
                gmod: { 
                  LensesStr: "WXY-1-XRW-34", Krons: "MNMN", LetterK: true,
                    Routes: [
                        {   RouteName: "ST1P", Lights: "5-53", noPogashenie: true, Switches: "ST1+", EnRou: true, PRou: "1" },
                        {   
                            RouteName: "ST1-1", Switches: "ST1+", NextSignal: "*", Manual: true, EnRou: true, PRou: "1", 
                            Lights: "5-5-53-1", ARSCodes: "2224" 
                        },
                        {
                            EnRou: true, PRou: "3", Switches: "ST1-,ST3+,ST5+", 
                            Lights: "5", ARSCodes: "2"
                        },
                        {
                            EnRou: true, PRou: "4", Switches: "ST1-,ST3-,ST6-", 
                            Lights: "5", ARSCodes: "2"
                        },
                        {
                            RouteName: "ST1-3", NextSignal: "STFIX3", Manual: true,
                            EnRou: true, PRou: "3", Switches: "ST1-,ST3+,ST5+,ST6+,ST4+", 
                            Lights: "5-5-5-53-1", ARSCodes: "22224"
                        },
                        {
                            RouteName: "ST1-4", NextSignal: "STFIX3", Manual: true,
                            EnRou: true, PRou: "4", Switches: "ST1-,ST3-,ST6-,ST5+,ST4-", 
                            Lights: "5-5-5-5-53-1", ARSCodes: "222224"
                        }
                    ]
                } 
            },
            { joint: '639', name: 'ОП', lenses: 'XR', autostop: 3, back: true, row: 3.7, gmod: { name: 'STOP', Letter: "OP", DTM: true, noPogashenie: true } },
    ]
  },
  {
    name: 'Сталинская',
    interval: 44,
    arsAllSteps: true,
    tStay: 25,
    K: 1,
    modes: {
      0: 'H',
      40: '0'

    },
    joints: [

    ],
    signals: [
    ]
  },
]