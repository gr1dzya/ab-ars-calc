var lines = lines || {};
lines['loopline'] = lines['loopline'] || {};
lines['loopline']['config'] = {
    wagonCount: 5,
};
lines['loopline']['1'] = [
    {
        name: 'ПТО',
        arsDrawBreakpoint: 4,
        arsAllSteps: false,
        tStay: 30,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            1100: '0',
            1761: 'T',
        },
        joints: [
            //{ x: 45, name: '159в1', limit: 80 },
            { x: 45 + 162.5, name: '173г', limit: 80 },
            { x: 45 + 162.5 + 62.5, name: '175', limit: 80, gmod: { RouteNumber: "F", Routes: [{},{ Switches: "MR7-", ARSCodes: "04", NextSignal: "*" }] } },
            { x: 45 + 162.5 + 62.5 + 162.5, name: '177', limit: 80, gmod: { Routes: [{},{ Switches: "MR7-", ARSCodes: "04", NextSignal: "*" }] } },
            { x: 45 + 162.5 + 62.5 + 162.5 + 425 - 150, name: '177а', limit: 80 },
            { x: 45 + 162.5 + 62.5 + 162.5 + 425, name: '177б', limit: 80 },
            { x: 45 + 162.5 + 62.5 + 162.5 + 225 + 400, name: '179', limit: 70 },
            { x: 1855 +2.5 - 62.5 - 75 - 87.5 - 112.5 - 112.5, name: '179а', limit: 70 },
            { x: 1855 +2.5 - 62.5 - 75 - 87.5 - 112.5, name: '179б', limit: 70 },
            { x: 1855 +2.5 - 62.5 - 75 - 87.5, name: '181', limit: 70 },
            { x: 1855 +2.5 - 62.5 - 75, name: '183', limit: 60 },
            { x: 1855 +2.5 - 62.5, name: '185', limit: 60 },
            { x: 1855 +2.5, name: '187', limit: 60, gmod: { Kanava: true } },
            { x: 1855 +2.5 + 62.5, name: '189', limit: 40 },
            { x: 1855 +2.5 + 62.5 + 50, name: '191', limit: 0 },
            { x: 1855 +2.5 + 62.5 + 50 + 37.5, name: '191а', limit: 0 },
            { x: 1855 +2.5 + 62.5 + 50 + 37.5 + 112.5, name: '191б', limit: 0 },
        ],
        signals: [
            //{ joint: '159в1',name:'МР-175',lenses: 'BWY-GRW',guard: 80, autostop: 3,                       g: '175' },
            //{ joint: '173г', name:'МР-177',lenses: 'BWY-GRW',guard: 80, service: 90, autostop: 3,          g: '177а', gmod: { LetterK: true } },            
            { joint: '177б', name: '179',  lenses:  'YGR',   guard: 80, service: 90, autostop: 3,          g: '179б', gmod: { Pole: 1 } },            
            { joint: '179а', name: '181',  lenses: 'YY-GR',  guard: 80, service: 35, autostop: 3,          y: '181', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { Pole: 3 } },            
            { joint: '179б', name: '183',  lenses: 'YY-GR',  guard: 70, service: 35, autostop: 3,          y: '183', yg: 'NEXT_y', g: 'NEXT_yg' },            
            { joint: '181',  name: '185',  lenses: 'YY-GR',  guard: 70, service: 35, autostop: 1,shift: 5, y: '185', yg: 'NEXT_y', g: 'NEXT_g' },            
            { joint: '183',  name: '187',  lenses: 'YY-GR',  guard: 60, service: 35, autostop: 1,          y: '187', g: 'NEXT_yg' },            
            { joint: '185',  name: '189',  lenses: 'YY-GR',  guard: 60, autostop: 1,                      yg: '189' },         
            { joint: '189',  name: '191',  lenses:   'x',    guard: 35, autostop: 3 },   
        ]
    },
    {
        name: 'Славная Страна',
        arsDrawBreakpoint: 4,
        arsAllSteps: false,
        tStay: 30,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            500: '0',
            1850: 'H',
            2700: '0',
            3270: 'T',
        },
        joints: [
            { x: 2.5, name: '187', limit: 0, gmod: { Kanava: true } },
            { x: 2.5 + 62.5, name: '189', limit: 60, later: { 60: 2 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "0004" }] } },
            { x: 2.5 + 62.5 + 50, name: '191', limit: 60, later: { 40: 3, 60: 2 } },
            { x: 2.5 + 62.5 + 50 + 37.5, name: '191а', limit: 60, later: { 40: 2, 60: 2 } },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5, name: '191б', limit: 60, later: { 40: 2, 60: 2 } },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 - 25, name: '191в', limit: 70, later: { 40: 1 } },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 175, name: '191г', limit: 70 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325, name: '193', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225, name: '195', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5, name: '195а', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5 + 225, name: '197', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5 + 225 + 200, name: '197а', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5 + 225 + 200 + 200, name: '199', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5 + 225 + 200 + 225 + 112.5 + 200 - 12.5, name: '199а', limit: 80 },
            { x: 2.5 + 62.5 + 50 + 37.5 + 112.5 + 300 + 325 + 225 + 212.5 + 225 + 200 + 225 + 112.5 + 200 + 200, name: '201', limit: 80 },
            { x: 3385 +5 - 62.5 - 75 - 100 - 125 - 125 - 150, name: '201а', limit: 80 },
            { x: 3385 +5 - 62.5 - 75 - 100 - 125 - 125, name: '201б', limit: 80 },
            { x: 3385 +5 - 62.5 - 75 - 100 - 125, name: '201в', limit: 80 },
            { x: 3385 +5 - 62.5 - 75 - 100, name: '203', limit: 80 },
            { x: 3385 +5 - 62.5 - 75, name: '205', limit: 70 },
            { x: 3385 +8 - 62.5, name: '207', limit: 60 },
            { x: 3385 +8 - 12.5, name: '209', limit: 60, gmod: { Kanava: true, Routes: [{ Switches: "PN1+" }, { Switches: "PN1-", ARSCodes: "004", NextSignal: "*" } ] } },
            { x: 3385 +8 + 62.5, name: '211', limit: 40 },
            { x: 3385 +8 + 62.5 + 50, name: '213', limit: 0 },
            { x: 3385 +8 + 62.5 + 50 + 37.5, name: '213а', limit: 0 },
            { x: 3385 +8 + 62.5 + 50 + 37.5 + 62.5, name: '213б', limit: 0 },
        ],
        signals: [         
            { joint: '189',  name: '191М',lenses:'YY-GR',guard: 35, service: 90, autostop: 3,                   y: '191г', g: 'NEXT_g' },         
            { joint: '191в', name: '193', lenses: 'YGR', guard: 80, service: 90, autostop: 3, left: true,       g: '193' },         
            { joint: '193',  name: '195', lenses:'YY-GR',guard: 80, service: 90, autostop: 3,                   y: '195а', g: 'NEXT_g' },         
            { joint: '195а', name: '197', lenses: 'YGR', guard: 80, service: 90, autostop: 1, left: true,       g: '197а', gmod: { LetterK: true } },         
            { joint: '197а', name: '199', lenses: 'YGR', guard: 80, service: 90, autostop: 3, shift: 20,        g: '199а', gmod: { LetterK: true } },         
            { joint: '199а', name: '201', lenses: 'YGR', guard: 80, service: 90, autostop: 1, left: true,       g: '201в', gmod: { LetterK: true } },             
            { joint: '201б', name: '203',   lenses: 'YY-GR',   guard: 80, service: 35, autostop: 3, left: true, y: '203', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { LetterK: true } },       
            { joint: '201в', name: 'ПН-205', lenses: 'YYG-Rw', guard: 80, service: 35, autostop: 3, left: true, y: '205', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { LetterK: true } },       
            { joint: '203',  name: 'ПН-207', lenses: 'YYG-Rw', guard: 70, service: 35, autostop: 1, left: true, y: '207', yg: 'NEXT_y', g: 'NEXT_g',  gmod: { LetterK: true } },       
            { joint: '205',  name: 'ПН-209', lenses: 'BYY-GRw',guard: 60, service: 35, autostop: 1,             y: '209', g: 'NEXT_yg',
                gmod: { 
                    LetterK: true, Routes: [
                        { RouteName: "PN1-1", PogashenieLights: "5-1", Switches: "PN1+" },
                        { Lights: "5", ARSCodes: "2", Switches: "PN1-" }
                    ] 
                } 
            },       
            { joint: '207',  name: '211', lenses: 'YY-GR',guard: 60, autostop: 1, yg: '211', gmod: { LetterK: true } },       
            { joint: '211', name:'ПН-213', lenses:  'X',  guard: 35, autostop: 3 },       
        ],
        mks: [
           { x: 175, name: '331МК' },
        ],
    },
    {
        name: 'Пионерская',
        arsDrawBreakpoint: 12,
        arsAllSteps: false,
        tStay: 25,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            550: '0',
            1861: 'T',
        },
        joints: [
            { x: 8 - 12.5, name: '209', limit: 0, gmod: { Kanava: true } },
            { x: 8 + 62.5, name: '211', limit: 60, later: { 60: 4 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "2004" }] } },
            { x: 8 + 62.5 + 50, name: '213', limit: 60, later: { 40: 4, 60: 4 } },
            { x: 8 + 62.5 + 50 + 37.5, name: '213а', limit: 60, later: { 40: 4, 60: 4 } },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5, name: '213б', limit: 60, later: { 40: 4, 60: 3 } },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 - 25 - 125, name: '213в', limit: 80, later: { 40: 3, 60: 2, 70: 1 } },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 - 25, name: '213г', limit: 80, later: { 40: 2, 60: 1 } },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 100, name: '213д', limit: 80, gmod: { Routes: [{},{ Switches: "PN7-", ARSCodes: "006", NextSignal: "*" }] } },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 200, name: '215', limit: 80 },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 225 + 200, name: '217', limit: 80 },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 225 + 200 + 150, name: '217а', limit: 80 },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 225 + 200 + 300, name: '219', limit: 80 },
            { x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 225 + 200 + 225 + 225, name: '219а', limit: 80 },
            { x: 2008 + 12.5 - 50 - 50 - 75 - 100 - 100 - 100, name: '219б', limit: 80 },
            { x: 2008 + 12.5 - 50 - 50 - 75 - 100 - 100, name: '219в', limit: 80, later: { 60: -1 } },
            { x: 2008 + 12.5 - 50 - 50 - 75 - 112.5, name: '221', limit: 80, later: { 40: -1 } },
            { x: 2008 + 12.5 - 50 - 50 - 75, name: '223', limit: 80 },
            { x: 2008 + 12.5 - 50 - 50, name: '225', limit: 70 },
            { x: 2008 + 12.5 - 50, name: '227', limit: 60, gmod: { Kanava: true, Routes: [{},{ NextSignal: "*", ARSCodes: "0004", Switches: "KR1-" }] } },
            { x: 2008 + 12.5, name: '229', limit: 60, gmod: { Kanava: true, Routes: [{},{ NextSignal: "*", ARSCodes: "0004", Switches: "KR1-" }] } },
            { x: 2008 + 12.5 + 50, name: '231', limit: 40 },
            { x: 2008 + 12.5 + 50 + 50, name: '101', limit: 0 },
            { x: 2008 + 12.5 + 50 + 50 + 62.5, name: '101а', limit: 0 },
            { x: 2008 + 12.5 + 50 + 50 + 62.5 + 50, name: '101б', limit: 0 },
        ],
        signals: [
            { joint: '211', name: 'ПН-213Г',lenses: 'YG-Rw', guard: 35, service: 80, autostop: 1, g: '215', gmod: { Krons: "MNM", LensesStr: "YG-K-RW" } },   
            { joint: '213г',name: 'ПН-215',lenses: 'YBG-Rw', guard: 80, service: 75, autostop: 3, noRY: true, y: '215', g: 'NEXT_g', 
                gmod: { 
                    Routes: [
                        { PogashenieLights: "4-4-4-2" }, 
                        { Switches: "PN7-", Lights: "4-4-4-4-13", PogashenieLights: "4-4-4-4-2", ARSCodes: "22228", NextSignal: "*" }
                    ] 
                } 
            },   
            { joint: '215', name: 'ПН-217',lenses: 'BYG-YYR-ZW', guard: 80, service: 75, autostop: 3, left: true, g: '217а',
                gmod: { 
                    LetterK: true, ColorLens: true, LensesStr: "BYG-M-YYR-XW", Krons: "LNLD", 
                    Routes: [
                        { RouteName: "PN217-1", PogashenieLights: "5-1", Switches: "PN7+", PRou: "1" },
                        { Lights: "6", ARSCodes: "2", Switches: "PN7-" },
                        { Lights: "6", ARSCodes: "2", Switches: "PRP-" },
                        { RouteName: "DEPOT1", NextSignal: "PNFIX7", Lights: "6-6-6-24", PogashenieLights: "6-6-6-1", ARSCodes: "2224", Switches: "PN7-,DEPDIR1+", PRou: "D", Manual: true }
                    ] 
                } 
            },
            { joint: '217', name: 'КР-219', lenses: 'YYG-Rw', guard: 80, service: 90, autostop: 3, left: true, y: '219в',  g: 'NEXT_y' }, 
            { joint: '219а', name: 'КР-221', lenses: 'BYY-GRw', guard: 80, service: 35, autostop: 3, y: '221', yg: 'NEXT_y', g: 'NEXT_yg',
                gmod: { 
                    LetterK: true, Routes: [
                        { RouteName: "KR1-1", PogashenieLights: "5-1", Switches: "KR1+" },
                        { Lights: "5", ARSCodes: "2", Switches: "KR1-" }
                    ] 
                } 
            },
            { joint: '219б', name:  '223',  lenses: 'YY-GR',  guard: 90, service: 35, autostop: 3, left: true, y: '223', yg: 'NEXT_y',g: 'NEXT_yg', gmod: { LetterK: true } }, 
            { joint: '219в', name:  '225',  lenses: 'YY-GR',  guard: 80, service: 35, autostop: 1, left: true, y: '225', yg: 'NEXT_y', g: 'NEXT_g', gmod: { LetterK: true } }, 
            { joint: '221',  name:  '227',  lenses: 'YY-GR',  guard: 80, service: 35, autostop: 1, left: true, y: '227', yg: 'NEXT_y', g: 'NEXT_g', gmod: { LetterK: true } }, 
            { joint: '223',  name:  '229',  lenses: 'YY-GR',  guard: 70, service: 35, autostop: 1, left: true, y: '229', g: 'NEXT_yg' }, 
            { joint: '225',  name:  '231',  lenses: 'YY-GR',  guard: 70, autostop: 1,  shift: 15,  left: true, yg:'231', gmod: { LetterK: true } }, 
            { joint: '231',  name: '101М',  lenses:  'X', guard: 35, autostop: 3 },       
            { joint: '213г', name:   'ОП',  lenses: 'ZR', left: true, autostop: 3, back: true, gmod: { name: 'PNOP', Letter: "OP", DTM: true, noPogashenie: true } },     
        ],
        switches: [
			{ x: 8 + 62.5 + 50 + 37.5 + 62.5 + 200 + 150 + 200 + 50, name: '7', left: false, trailing: false },
		],
        mks: [
        ],
    },
    {
        name: 'Спермоапрельская',
        arsDrawBreakpoint: 7,
        arsAllSteps: false,
        tStay: 30,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            550: '0',
            2200: 'P200',
            2580: '0',
            2646: 'T',
        },
        joints: [
            { x: 7 + 12.5, name: '229', limit: 0 },
            { x: 7 + 12.5 + 50, name: '231', limit: 60, later: { 60: 1 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "0004" }] } },
            { x: 7 + 12.5 + 50 + 50, name: '101', limit: 70, later: { 40: 1, 60: 1, 70: 1 } },
            { x: 7 + 12.5 + 50 + 50 + 62.5, name: '101а', limit: 70, later: { 40: 1, 60: 1, 70: 1 } },
            { x: 7 + 12.5 + 50 + 50 + 62.5 + 50, name: '101б', limit: 70, later: { 40: 1, 60: 1 } },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 - 12.5, name: '101в', limit: 70 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250, name: '103', limit: 70 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 100, name: '103а', limit: 70 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 50 - 12.5, name: '105', limit: 80 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 50 + 225, name: '107', limit: 80 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 237.5 + 200, name: '107а', limit: 80 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 237.5 + 200 + 262.5, name: '109', limit: 80 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 237.5 + 200 + 262.5 + 225, name: '109а', limit: 80 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 237.5 + 200 + 262.5 + 225 + 225 - 112.5, name: '109б', limit: 70 },
            { x: 7 + 62.5 + 50 + 37.5 + 62.5 + 250 + 250 + 325 + 237.5 + 200 + 262.5 + 225 + 225, name: '111', limit: 70 },
            { x: 2777 - 7.5 + 12.5 + 12.5 - 75 - 75 - 100 - 112.5 - 125, name: '111а', limit: 70, later: { 70: -1 } }, //, 80: -2
            { x: 2777 - 7.5 + 12.5 + 12.5 - 75 - 75 - 100 - 112.5, name: '111б', limit: 60, later: { 60: -1 } },
            { x: 2777 - 7.5 + 12.5 + 12.5 - 75 - 75 - 100, name: '113', limit: 60 },
            { x: 2777 - 7.5 + 12.5 + 12.5 - 75 - 75, name: '115', limit: 60 },
            { x: 2777 - 7.5 + 12.5 + 12.5 - 75 - 12.5, name: '117', limit: 60 },
            { x: 2777 - 7.5, name: '119', limit: 60, gmod: { Kanava: true } },
            { x: 2777 - 7.5 + 62.5, name: '121', limit: 40, later: { 40: -1 } },
            { x: 2777 - 7.5 + 62.5 + 50, name: '123', limit: 0 },
            { x: 2777 - 7.5 + 62.5 + 50 + 62.5, name: '123а', limit: 0 },
            { x: 2777 - 7.5 + 62.5 + 50 + 62.5 + 75, name: '123б', limit: 0 },
        ],
        signals: [
            { joint: '231',  name: '101М',lenses: 'YY-GR', guard: 35, service: 80, autostop: 3,          y: '101в', g: 'NEXT_y', gmod: { Krons: "MM", LetterK: true } },  
            { joint: '101в', name: '103', lenses: 'YY-GR', guard: 80, service: 80, autostop: 3,          y: '103а',  g: 'NEXT_g' },  
            { joint: '103',  name: '105', lenses:  'YGR',  guard: 80, service: 80, autostop: 3,          g: '105' },  
            { joint: '105',  name: '107', lenses: 'YY-GR', guard: 80, service: 80, autostop: 3,          y: '107а', g: 'NEXT_y' },  
            { joint: '107а', name: '109', lenses: 'YY-GR', guard: 80, service: 80, autostop: 1,          y: '109б', g: 'NEXT_y' },  
            { joint: '109а', name: '111', lenses: 'YY-GR', guard: 80, service: 80, autostop: 1,          y: '111б',yg: 'NEXT_y', g: 'NEXT_yg' }, 
            { joint: '111а', name: '113', lenses: 'YY-GR', guard: 70, service: 35, autostop: 3,shift: 15,y: '113', yg: 'NEXT_y' },  //, g: 'NEXT_yg'
            { joint: '111б', name: '115', lenses: 'YY-GR', guard: 60, service: 35, autostop: 3,          y: '115', yg: 'NEXT_y' },  //, g: 'NEXT_yg'
            { joint: '113',  name: '117', lenses: 'YY-GR', guard: 60, service: 35, autostop: 1,          y: '117', yg: 'NEXT_y' },   //, g: 'NEXT_g' 
            { joint: '115',  name: '119', lenses: 'YY-GR', guard: 60, service: 35, autostop: 1,shift: 13,y: '119', yg: 'NEXT_yg' },  
            { joint: '117',  name: '121', lenses: 'YY-GR', guard: 60, autostop: 1, shift: 6,            yg:'121' },     
            { joint: '121', name: 'ПР-123М', lenses: 'X',  guard: 35, autostop: 3 },       
            { joint: '123а', name: 'ПР-125', lenses: 'X', autostop: 3 },       
        ],
        mks: [
           { x: 510, name: '311МК' },
        ],
    },
    {
        name: 'Парк',
        arsDrawBreakpoint: 8,
        arsAllSteps: false,
        tStay: 30,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            550: '0',
            1100: 'H',
            1450: '0',
            2356: 'T',
        },
        joints: [
            { x: -7.5 - 62.5, name: '117', limit: 0 },
            { x: -7.5, name: '119', limit: 60, later: { 60: 2 }, gmod: { Kanava: true } },
            { x: -7.5 + 62.5, name: '121', limit: 60, later: { 40: -1, 60: 1 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "004" }] } },
            { x: -7.5 + 62.5 + 50, name: '123', limit: 70, later: { 40: 1, 60: 1, 70: 1 }, gmod: { Routes: [{ RouteName: "PR1-1" }, { Switches: "PR3-", ARSCodes: "000004", NextSignal: "*" }, { RouteName: "PR1-V", ARSCodes: "004", NextSignal: "*", Manual: true }] } },
            { x: -7.5 + 12.5 + 62.5 + 100, name: '123а', limit: 70, later: { 40: 1, 60: 1, 70: 1 } },
            { x: -7.5 + 12.5 + 62.5 + 100 + 37.5, name: '123б', limit: 70, later: { 40: 1, 60: 1 }, gmod: { Routes: [{ RouteName: "PR1-1" }, { Switches: "PR3-", ARSCodes: "0004", NextSignal: "*" }, { Switches: "PR1-", ARSCodes: "004", NextSignal: "*" }, { RouteName: "PR1-V", ARSCodes: "004", NextSignal: "*", Manual: true }] } },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125, name: '125', limit: 70 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225, name: '127', limit: 80, gmod: { RouteNumber: "1" } },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5 - 125, name: '127а', limit: 80 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5, name: '127б', limit: 80 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5 + 225, name: '131', limit: 70 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5 + 225 + 112.5, name: '131а', limit: 70 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5 + 225 + 112.5 + 225, name: '133', limit: 70 },
            { x: -7.5 + 12.5 + 62.5 + 100 + 50 + 125 + 125 + 225 + 462.5 + 225 + 112.5 + 225 + 187.5, name: '133а', limit: 70 },
            { x: 2518 - 75 - 87.5 - 75 - 100 - 112.5 - 12.5, name: '133б', limit: 70 },
            { x: 2518 - 75 - 87.5 - 75 - 100, name: '133в', limit: 70 },
            { x: 2518 - 75 - 87.5 - 75, name: '135', limit: 70 },
            { x: 2518 - 75 - 87.5, name: '137', limit: 70 },
            { x: 2518 - 75, name: '139', limit: 70 },
            { x: 2518, name: '141', limit: 60, gmod: { Kanava: true } },
            { x: 2518 + 62.5, name: '143', limit: 40 },
            { x: 2518 + 62.5 + 50, name: '145', limit: 0 },
            { x: 2518 + 62.5 + 50 + 37.5, name: '145а', limit: 0 },
            { x: 2518 + 62.5 + 50 + 37.5 + 62.5, name: '145б', limit: 0 },
        ],
        signals: [  
            { joint: '121',name: 'ПР-123М',lenses:  'WYG-RW',  guard: 35, service: 35, autostop: 3, g: '125', 
                gmod: { 
                    Routes: [
                        { RouteName: "PR1-1" }, 
                        { RouteName: "PR1-V", Lights: "42-42-42-42-42-1", PogashenieLights: "0", ARSCodes: "004", NextSignal: "*", Manual: true },
                        { RouteName: "PR1-3", Lights: "42-42-42-42-42-42-1", PogashenieLights: "0", ARSCodes: "004", NextSignal: "*", Manual: true }
                    ] 
                } 
            },       
            { joint: '123а',name:'ПР-125М',lenses: 'BWY-GRW',  guard: 80, service: 80, autostop: 3, noRY: true, y: '125', g: 'NEXT_y', 
                gmod: { 
                    LensesStr: "BWY-M-GRW", Krons: "LD", LetterK: true, 
                    Routes: [
                        { RouteName: "PR1-1", PogashenieLights: "5-5-5-1", PogashenieARS: "2227", Switches: "PR1+,PKD6+" }, 
                        { Switches: "PR1-", Lights: "5", ARSCodes: "2" }, { Switches: "PKD6-", Lights: "5", ARSCodes: "2" }, 
                        { RouteName: "PR1-V", Lights: "5-5-5-2", Switches: "PR1+", NextSignal: "*", PogashenieLights: "5-5-5-1", ARSCodes: "2224", EnRou: true, PRou: "V", Manual: true }, 
                        { RouteName: "PR1-3", Lights: "5-5-5-5-2", Switches: "PR1+,PR3-", NextSignal: "*", PogashenieLights: "5-5-5-5-1", ARSCodes: "22224", EnRou: true, PRou: "3", Manual: true }
                    ] 
                } 
            },       
            { joint: '125', name: 'ПР-127',lenses:'YWY-YGR-BW',guard: 80, service: 80, autostop: 1, y: '127б', g: 'NEXT_y', 
                gmod: { 
                    LensesStr: "YWY-M-XGR-BW", Krons: "LNLD", ColorLens: true, 
                    Routes: [
                        { RouteName: "PR1-1", PogashenieLights: "6-7", Switches: "PR3+" }, 
                        { Switches: "PR3-", Lights: "6", ARSCodes: "2" }, 
                        { RouteName: "PR1-V", Lights: "6-63", NextSignal: "*", ARSCodes: "24", Manual: true }, 
                        { RouteName: "PR1-3", Lights: "6-6-2", Switches: "PR3-", NextSignal: "PRFIX7", PogashenieLights: "6-6-7", ARSCodes: "224", PRou: "P", Manual: true }
                    ] 
                } 
            },     
            { joint: '127б', name: '131',  lenses:  'YY-GR',   guard: 80, service: 80, autostop: 3, y: '131а', g: 'NEXT_y' },       
            { joint: '131а', name: '133',  lenses:  'YY-GR',   guard: 80, service: 80, autostop: 3, y: '133в',yg: 'NEXT_y', g: 'NEXT_yg' },          
            { joint: '133б', name: '135',  lenses:  'YY-GR',   guard: 80, service: 35, autostop: 3, left: true, shift: 10,y: '135', yg: 'NEXT_y', g: 'NEXT_yg' },          
            { joint: '133в', name: '137',  lenses:  'YY-GR',   guard: 70, service: 35, autostop: 1, left: true, shift: 18,y: '137', yg: 'NEXT_y', g: 'NEXT_yg' },          
            { joint: '135',  name: '139',  lenses:  'YY-GR',   guard: 60, service: 35, autostop: 1, left: true, y: '139', yg: 'NEXT_y', g: 'NEXT_g' },          
            { joint: '137',  name: '141',  lenses:  'YY-GR',   guard: 60, service: 35, autostop: 1, left: true, y: '141', g: 'NEXT_yg' },          
            { joint: '139',  name: '143',  lenses:  'YY-GR',   guard: 60, autostop: 1, yg: '143' },          
            { joint: '143',  name: '145М', lenses:    'X',     guard: 35, autostop: 3 },       
        ],
        mks: [
           { x: 564, name: '321МК' },
        ],
    },
    {
        name: 'Мертвостроителей',
        arsDrawBreakpoint: 8,
        tStay: 25,
        K: 1.5,
        interval: 44,
        modes: {
            0: 'H',
            200: '0',
            450: 'P200',
            800: '0',
            1400: 'H',
            1750: '0',
            2552: 'T',
        },
        joints: [
            { x: 0, name: '141', limit: 0 },
            { x: 0 + 62.5, name: '143', limit: 60, later: { 60: 1 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "0004" }] } },
            { x: 0 + 62.5 + 50, name: '145', limit: 60, later: { 40: 2, 60: 1 } },
            { x: 0 + 62.5 + 50 + 37.5, name: '145а', limit: 60, later: { 40: 1, 60: 1 } },
            { x: 0 + 62.5 + 50 + 37.5 + 62.5, name: '145б', limit: 60, later: { 40: 1, 60: 1 } },
            { x: 75 + 50 + 175, name: '145в', limit: 60, later: { 40: 1 } },
            { x: 75 + 50 + 175 + 212.5, name: '147', limit: 80 },
            { x: 75 + 50 + 175 + 225 + 200 - 50, name: '147а', limit: 80, later: { 80: -1 } },
            { x: 75 + 50 + 175 + 225 + 325 - 50, name: '147б', limit: 70 },
            { x: 75 + 50 + 175 + 225 + 325 + 112.5, name: '149', limit: 60 },
            { x: 75 + 50 + 175 + 225 + 325 + 250, name: '151', limit: 60 },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 175 + 12.5, name: '153', limit: 60 },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 300 - 12.5, name: '153а', limit: 60 },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 300 + 100 + 100 + 12.5, name: '155', limit: 60 },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 300 + 100 + 100 + 12.5 + 212.5, name: '155а', limit: 70 },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 300 + 100 + 100 + 350 + 12.5, name: '157', limit: 80, later: { 80: 4 } },
            { x: 75 + 50 + 175 + 225 + 325 + 250 + 300 + 100 + 100 + 250 + 250 + 12.5, name: '157а', limit: 80 },
            { x: 2628 -3 - 62.5 - 62.5 - 62.5 - 75 - 100, name: '159', limit: 80 },
            { x: 2628 -3 - 62.5 - 62.5 - 62.5 - 75 + 12.5, name: '159а', limit: 80 },
            { x: 2628 -3 - 62.5 - 62.5 - 62.5 + 12.5, name: '161', limit: 70 },
            { x: 2628 -3 - 62.5 - 62.5 + 12.5, name: '163', limit: 70, later: { 60: -1 } },
            { x: 2628 -3 - 62.5, name: '165', limit: 60 },
            { x: 2628 -3, name: '167', limit: 60, later: { 40: -1 }, gmod: { Kanava: true } },
            { x: 2628 -3 + 62.5, name: '169', limit: 40 },
            { x: 2628 -3 + 62.5 + 37.5, name: '171', limit: 0 },
            { x: 2628 -3 + 62.5 + 50 + 25, name: '173', limit: 0 },
            { x: 2628 -3 + 62.5 + 50 + 25 + 25 + 50, name: '173а', limit: 0 },
            { x: 2628 -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5, name: '173б', limit: 0 },
        ],
        signals: [
            { joint: '143',  name: '145М',lenses: 'YY-GR', guard: 35, service: 35, autostop: 3,           y: '145в',yg: 'NEXT_y', g: 'NEXT_yg', gmod: { Pole: 1, Krons: "MM", Routes: [{}, { NextSignal: "FIX1", Switches: "MK341-", Lights: "4", ARSCodes: "0" }, { NextSignal: "FIX1", Switches: "MK351-", Lights: "4", ARSCodes: "0" }] }},
            { joint: '145в', name: '147', lenses: 'YY-GR', guard: 60, service: 35, autostop: 3,           y: '147б',yg: 'NEXT_y', g: 'NEXT_g' },
            { joint: '147',  name: '149М',lenses: 'YY-GR', guard: 80, service: 35, autostop: 3,left: true,y: '149',  g: 'NEXT_y', gmod: { Routes: [{}, { Switches: "MK351-", Lights: "4", ARSCodes: "0" }] } },
            { joint: '147б', name: '151', lenses: 'YY-GR', guard: 70, service: 65, autostop: 3,           y: '151',  g: 'NEXT_y', gmod: { Routes: [{}, { Switches: "MK351-", Lights: "4", ARSCodes: "0" }] } },
            { joint: '151',  name: '153м',lenses: 'YY-GR', guard: 60, service: 60, autostop: 3,left: true,y: '153а', g: 'NEXT_y', gmod: { LetterK: true, Routes: [{}, { Switches: "MK341-", Lights: "4", ARSCodes: "0" }] } },
            { joint: '153а', name: '155', lenses: 'YY-GR', guard: 60, service: 60, autostop: 3,           y: '155а', g: 'NEXT_y', gmod: { SignalType: 7, Pole: 3, Routes: [{}, { Switches: "MK341-", Lights: "4", ARSCodes: "0" }] } },
            { joint: '155',  name: '157', lenses: 'YY-GR', guard: 80, service: 60, autostop: 3,           y: '157а',yg: 'NEXT_y', g: 'NEXT_yg', gmod: { LetterK: true } },
            { joint: '157',  name: '159', lenses: 'YY-GR', guard: 80, service: 35, autostop: 3,           y: '159а',yg: 'NEXT_y', g: 'NEXT_yg', gmod: { LetterK: true } },
            { joint: '157а', name: '161', lenses: 'YY-GR', guard: 80, service: 35, autostop: 3,           y: '161', yg: 'NEXT_y', g: 'NEXT_yg', gmod: { LetterK: true } },
            { joint: '159',  name: '163', lenses: 'YY-GR', guard: 70, service: 35, autostop: 3,           y: '163', yg: 'NEXT_y', g: 'SECOND_yg', gmod: { LetterK: true } },
            { joint: '159а', name: '165', lenses: 'YY-GR', guard: 60, service: 25, autostop: 1,           y: '165', yg: 'NEXT_y', g: 'NEXT_g', gmod: { LetterK: true } },
            { joint: '161',  name: '167', lenses: 'YY-GR', guard: 60, service: 25, autostop: 1,           y: '167', yg: 'NEXT_y', g: 'NEXT_g', gmod: { LetterK: true } },
            { joint: '163',  name: '169', lenses: 'YY-GR', guard: 60, service: 25, autostop: 1,left: true,y: '169',  g: 'NEXT_yg', gmod: { LetterK: true } },
            { joint: '165',  name: '171', lenses: 'YY-GR', guard: 60, autostop: 1, shift: 15,             yg:'171', gmod: { LetterK: true } },
            { joint: '169',  name: 'МР-173', lenses: 'x',  guard: 35, autostop: 3 },
        ],
        mks: [
           { x: 999, name: '351МК' },
           { x: 1464, name: '341МК' },
        ],
    },
    {
        name: 'Морская',
        arsDrawBreakpoint: 6,
        tStay: 25,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            400: '0',
        },

        joints: [
            { x: -3, name: '167', limit: 0 },
            { x: -3 + 62.5, name: '169', limit: 60, later: { 60: 4 }, gmod: { Approve0: true, Routes: [{ PogashenieARS: "0004" }] } },
            { x: -3 + 62.5 + 37.5, name: '171', limit: 70, later: { 40: 4, 60: 3, 70: 2, 80: 2 }, gmod: { Routes: [{},{ Switches: "MR1-,MR3-", ARSCodes: "000000004", NextSignal: "*" }] } },
            { x: -3 + 62.5 + 50 + 25, name: '173', limit: 80, later: { 40: 4, 60: 3, 70: 2, 80: 2 }, gmod: { Routes: [{},{ Switches: "MR1-,MR3-", ARSCodes: "00000004", NextSignal: "*" }] } },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50, name: '173а', limit: 80, later: { 40: 3, 60: 2, 70: 2, 80: 2 }, gmod: { Routes: [{},{ Switches: "MR1-,MR3-", ARSCodes: "0000004", NextSignal: "*" }] } },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5, name: '173б', limit: 80, later: { 40: 2, 60: 2, 70: 2, 80: 2 }, gmod: { Routes: [{},{ Switches: "MR1-,MR3-", ARSCodes: "000004", NextSignal: "*" }] } },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5 + 75, name: '5A', limit: 80, later: { 40: 2, 60: 2, 70: 1 }, gmod: { Routes: [{NextSignal: "MRFIX1", Lights: "5-5-53-53-53-4", ARSCodes: "02068" }] } },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5 + 75 + 232.5, name: '173г1', limit: 80, gmod: { Routes: [{ ARSCodes: "0" }, { NextSignal: "MRFIX3", Switches: "MR5-,MR7-", ARSCodes: "0004" }] } },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5 + 75 + 232.5 + 62.5, name: '6111', limit: 80 },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5 + 75 + 232.5 + 62.5 + 10, name: '611', limit: 80 },
            { x: -3 + 62.5 + 50 + 25 + 25 + 50 + 62.5 + 75 + 232.5 + 62.5 + 162.5, name: '631', limit: 80 },

        ],
        signals: [
            { joint: '169', name: 'МР-173', lenses: 'BWY-YGR-Zw', guard: 35, autostop: 1, y: '6111', g: 'NEXT_g', 
                gmod: { 
                    ColorLens: true, LensesStr: "XWY-M-YGR-XW", Krons: "LNLD", 
                    Routes: [
                        { RouteName: "MR1-1" },
                        { RouteName: "MR1-3", Switches: "MR1-,MR3-", Lights: "64-64-64-64-64-64-64-64-64-2", ARSCodes: "4", NextSignal: "*", Manual: true, PogashenieLights: "0" }
                    ] 
                } 
            },
            { joint: '5A', name: 'МР-175', lenses: 'BWY-GRW', guard: 80, autostop: 3, g: '611', 
                gmod: { 
                    LensesStr: "BWY-M-GRW", Krons: "LNL", OW: "[-7 0 0]", 
                    Routes: [
                        { RouteName: "MR1-1", Switches: "MR1+,MR3+", PogashenieLights: "5-5-1" },
                        { Switches: "MR1-", Lights: "5", ARSCodes: "2", EnRou: true, PRou: "P" },
                        { RouteName: "MR1-3", Switches: "MR1-,MR3-", Lights: "5-5-5-5-2", PogashenieLights: "5-5-5-5-1", ARSCodes: "22224", NextSignal: "*", Manual: true },
                        { RouteName: "MR1P", Switches: "MR1+,MR3+", Lights: "5", ARSCodes: "2", NextSignal: "FIX1", Manual: true }
                    ] 
                } 
            },
            //{ joint: '173г1', name: 'МР-177', lenses: 'BWY-GRW', guard: 80, autostop: 3, y: '63а', g: 'NEXT_y', 
            //    gmod: { 
            //        LetterK: true, RouteNumber: "F", 
            //        Routes: [
            //            { RouteName: "MR1-1", Switches: "MR5+,MR7+", PogashenieLights: "5-5-1" },
            //            { Switches: "MR7-", Lights: "5", ARSCodes: "2" }
            //        ] 
            //    } 
            //},  
        ],
    },
    {
        name: 'ПТО',
        arsDrawBreakpoint: 6,
        tStay: 25,
        K: 1,
        interval: 44,
        modes: {
            0: 'H',
            50: '0',
        },

        joints: [],
        signals: [],
    },
];