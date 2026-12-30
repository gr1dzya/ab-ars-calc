 --local R50_MODE = false
--local RAYS = false
local NEW_ERA = true
local importSignalData

local function PlaceSurface()
    importSignalData("signals-surface-1.json", 1, true)
    importSignalData("signals-surface-2.json", 2, true)
    importSignalData("signals-surface-1_additional.json", 1, false)
    importSignalData("signals-surface-2_additional.json", 2, false)
end

local function PlaceImaga()
    importSignalData("signals-imagine-1.json", 9, true)
    importSignalData("signals-imagine-2.json", 1, true)
    importSignalData("IMAGINE_ME3.json", 3, true)
    importSignalData("IMAGINE_ME4.json", 2, true)
    importSignalData("signals-imagine-1_additional.json", 9, false)
    importSignalData("signals-imagine-2_additional.json", 1, false)
end

local function PlaceSokolka()
    importSignalData("signals-sokolka-1.json", 1, true)
    importSignalData("signals-sokolka-2.json", 2, true)
    importSignalData("signals-sokolka-1_additional.json", 1, false)
    importSignalData("signals-sokolka-2_additional.json", 2, false)
    importSignalData("sokolka_UN3.json", 4, true)
    importSignalData("sokolka_UN4.json", 5, true)
    importSignalData("sokolka_TP3.json", 7, true)
end

local function PlaceRedux()
    importSignalData("signals-crossline-redux_pony10-1.json", 6, true)
    importSignalData("signals-crossline-redux_pony10-2.json", 7, true)
    importSignalData("REDUX1_ADD.json", 6, false)
    importSignalData("REDUX2_ADD.json", 7, false)
    importSignalData("Redux_MD3.json", 2, false)
    importSignalData("Redux_MD4.json", 1, false)
    importSignalData("Redux_OK3.json", 4, false)
    importSignalData("Redux_OK4.json", 5, false)
    importSignalData("Redux_OL3.json", 8, false)
    importSignalData("Redux_PH3.json", 3, false)
    importSignalData("Redux_ML3.json", 9, false)
    importSignalData("Redux_ML4.json", 10, false)
end

local function PlaceSamara()
    importSignalData("signals-samara-1.json", 1, true)
    importSignalData("signals-samara-2.json", 2, true)
    importSignalData("SAMARA_1ADD.json", 1, false)
    importSignalData("SAMARA_2ADD.json", 2, false)
end

local function PlaceZaloopline()
    importSignalData("signals-loopline-1.json", 1, true)
    importSignalData("loopline_ADD1.json", 1, false)
    importSignalData("loopline_PN3.json", 7, true)
    importSignalData("loopline_PN4.json", 6, true)
    importSignalData("loopline_KR3.json", 4, true)
    importSignalData("loopline_KR4.json", 3, true)
    importSignalData("loopline_PR21.json", 25, true)
    importSignalData("loopline_VETKA1.json", 8, true)
    importSignalData("loopline_VETKA2.json", 5, true)
    importSignalData("signals-loopline-2.json", 2, true)
    importSignalData("loopline_ADD2.json", 2, false)
    importSignalData("signals-loopline-3.json", 8, false)
end

local function PlaceMalina()
    importSignalData("signals-neocrimson_pony10_new-1.json", 1, true)
    importSignalData("signals-neocrimson_pony10_new-2.json", 2, true)
    importSignalData("malina_ADD1.json", 1, false)
    importSignalData("malina_ADD2.json", 2, false)
    importSignalData("malina_FN3.json", 7, true)
    importSignalData("malina_ST3.json", 11, true)
    importSignalData("malina_ST4.json", 12, true)
    importSignalData("malina_BR13.json", 13, true)
    importSignalData("malina_BR14.json", 14, true)
end

local function PlaceKalina()
    importSignalData("signals-kalina-1.json", 1, true)
end

local function PlaceCrossline()
    importSignalData("signals-crossline_pony10-1.json", 7, true)
    importSignalData("signals-crossline_pony10-2.json", 8, true)
    importSignalData("cros_PTOD.json", 9, true)
    importSignalData("cros_PTOD2.json", 14, true)
end

local maps = {
    gm_metro_surfacemetro_w = {
        pogashenie = false,
        TwoToSix = false,
        DneprPogash = false,
        sigType = 7,
        func = PlaceSurface,
        folder = 'surface',
    },
    gm_metro_jar_imagine_line_v4 = {
        pogashenie = true,
        TwoToSix = false,
        DneprPogash = false,
        sigType = 6,    
        func = PlaceImaga,    
        folder = 'imaga',
    },
    gm_metro_sokolka = {
        pogashenie = false,
        TwoToSix = true,
        DneprPogash = false,
        sigType = 8,    
        func = PlaceSokolka,
        folder = 'sokolka',
    },
    gm_metro_crossline_r199h = {
        pogashenie = true,
        TwoToSix = false,
        DneprPogash = false,
        sigType = 6,    
        func = PlaceRedux,    
        folder = 'redux',
    },
    gm_smr_1993 = {
        pogashenie = false,
        TwoToSix = true,
        DneprPogash = false,
        sigType = 8,    
        func = PlaceSamara,  
        folder = 'samara',  
    },
    gm_mus_loopline_r = {
        pogashenie = true,
        TwoToSix = false,
        DneprPogash = true,
        sigType = 6,    
        func = PlaceZaloopline,  
        folder = 'zaloopline',  
    },
    gm_mustox_neocrimson_line_a = {
        pogashenie = true,
        TwoToSix = false,
        DneprPogash = false,
        sigType = 6,    
        func = PlaceMalina,    
        folder = 'molina',
    },
    gm_metro_kalinin_v3 = {
        pogashenie = true,
        TwoToSix = false,
        DneprPogash = true,
        sigType = 6,    
        func = PlaceKalina,  
        folder = 'kalina',  
    },
    gm_metro_crossline_n4a = {
        pogashenie = false,
        TwoToSix = true,
        DneprPogash = false,
        sigType = 8,    
        func = PlaceCrossline,    
        folder = 'crossline',
    }
}

local curMap = game.GetMap()
local pogashenie = maps[curMap].pogashenie
local TwoToSix = maps[curMap].TwoToSix
local DneprPogash = maps[curMap].DneprPogash
local sigType = maps[curMap].sigType
local PogashenieCommand = 'suka'

local angle_mirror = Angle(0, 180, 0)

local surface = curMap == 'gm_metro_surfacemetro_w'
local SOKOLKA = curMap == 'gm_metro_sokolka'
local kalina = curMap == 'gm_metro_kalinin_v3'

local sokolka_st = {
    TP211 = "BWY-GRW",
    TP205 = "BG-RW",
    TP3 = "BW-RW-M",
    TPD = "BW-RW",
    TPG = "BW-RW",
    TPOP = "RR",
    UNOP = "RR",
    SPOP = "RR",
    UZ207 = "BWG-RW-M",
    UZ1 = "BW-RW",
    UZ2 = "BW-RW",
    UZD = "BYR-YW",
    UN3 = "BW-RW-M",
    UN4 = "BW-RW-M",
    UN188 = "BG-RW",
    UN177 = "BYG-RW",
    UN181MG = "BWY-GRW",
    UND = "BW-RW-M",
    SP168 = "BYG-RW",
    SP161M = "BYW-YRW",
    SP163M = "BWY-GRW",
    SPD = "BYW-YRW",
    SPV = "BW-RW-M",
}

local kalina_stay = {
    ['81M'] = 'GR',
    NV85 = 'GRW-BX',
    ['379'] = true,
    ['365M'] = true,
    ["W'347"]  = 'YBG-Rw',
    ['343Г'] = true,
    ['331'] = true,
    ['317'] = true,
}

local function getSignalTrackRerailTrace(trackID, x, isBack)
    local downVector = Vector(0, 0, -100) -- было -300
    local pos, dir = Metrostroi.GetTrackPosition(Metrostroi.Paths[trackID], x)
    if not pos or not dir then
        print("Failed to get track position for trackID: ", trackID, " at x: ", x)
        return
    end
    local trace = util.TraceLine({
        start = pos,
        endpos = pos + downVector,
        mask = MASK_NPCWORLDSTATIC
    })

    local length = trace.HitPos:Distance(pos) * 2
    local playerPos = Either(isBack, pos + (dir * length), pos - (dir * length))
    local playerAim = (trace.HitPos - playerPos):GetNormalized()
    local rerailTrace = Metrostroi.RerailGetTrackData(trace.HitPos, playerAim)
    if not rerailTrace then
        print("Failed to rerail trace at position: ", trace.HitPos)
        return
    end
    return rerailTrace
end

--[[function getWallTraceLength(trackID, x, isBack)
    local pos, dir = Metrostroi.GetTrackPosition(Metrostroi.Paths[trackID], x)
    local rightVector = Vector(300, 0, 0)
    local trace = util.TraceLine({
        start = pos + Vector(0, 0, -50),
        endpos = pos + rightVector,
        mask = bit.bor(CONTENTS_SOLID, CONTENTS_MOVEABLE, CONTENTS_MONSTER, CONTENTS_WINDOW, CONTENTS_DEBRIS, CONTENTS_GRATE, CONTENTS_AUX)
    })

    local length = trace.HitPos:Distance(pos)
    print(length)
    PrintTable(trace)
    return length, trace
end]]

local function getSignalTrackPositionAngles(rerailTrace)
    if not rerailTrace then
        print("Rerail trace is nil")
        return
    end

    local position = rerailTrace.centerpos - rerailTrace.up * 9.5
    local angles = (-rerailTrace.right):Angle()
    return position, angles
end

--[[function getAutostopTrackPositionAngles(rerailTrace)
    if not rerailTrace then
        print("Rerail trace is nil")
        return
    end

    local position = rerailTrace.centerpos
    local angles = rerailTrace.right:Angle()
    return position, angles
end]]

local function getAutostopNewEraTrackPositionAngles(rerailTrace)
    if not rerailTrace then
        print("Rerail trace is nil")
        return
    end

    local position = rerailTrace.centerpos - Vector(0, 0, 9.5)
    local angles = rerailTrace.right:Angle()
    return position, angles
end

--[[local function getRayTrackPositionAngles(rerailTrace)
    if not rerailTrace then
        print("Rerail trace is nil")
        return
    end

    local position = rerailTrace.centerpos
    local angles = rerailTrace.forward:Angle()
    return position, angles
end]]

local function setPogashenieLights(Lights, blueLight, keepRY, laterBlue)       
    local parts = string.Explode("-", Lights) 
    local first = parts[1]
    local second = keepRY and parts[2] or first
    local out = { first }
    
    if first and second then
        for i = 2, #parts do
            if parts[i] == second then
                out[#out + 1] = second
            else
                break
            end
        end
        out[#out + 1] = blueLight
    end

    if laterBlue then
        for k = 1, laterBlue do
            table.insert(out, k, first)
        end
    end
    
    return table.concat(out, "-")
end

local function reducere(ARSCodes, freq)
    local parts = string.Explode("", ARSCodes)
    local out = {}

    for i = 1, #parts do
        if tonumber(parts[i]) >= freq then
            out[i] = freq
            break 
        end
        out[i] = parts[i]
    end
    
    return table.concat(out, "")
end

local function editParams(options, arsBackName)
	local Params = {}
	Params.SpawnRC = true
	if options.Led then Params.Led = true end 
	if options.DTM then Params.DTM = true end 
	if options.FLeft then Params.FLeft = true end 
	if options.Kanava then Params.Kanava = true end 
	if options.LetterK then Params.LetterK = true end 
	if options.ColorLens then Params.ColorLens = true end 
	if options.FrontArsName then Params.LetterL = options.FrontArsName else Params.LetterL = string.sub(options.Name, 3) end 
	if options.LetterB then Params.LetterB = options.LetterB else Params.LetterB = tostring(arsBackName):upper() end 
	if options.OnPoleZ then Params.OnPoleZ = options.OnPoleZ end 
	if options.Letter then Params.Letter = options.Letter end 
	if options.Types then Params.Types = options.Types end 
	if options.Krons then Params.Krons = options.Krons end 
	if options.Pole then Params.Pole = options.Pole end 
	if options.Left then 
		Params.FLeft = true 
	else
		Params.LetterA = true
	end
	if options.Street then 
		Params.Street = true 
		Params.Shit = true
	end 
	if options.OW then 
		Params.OW = true
		Params.VectorOW = options.OW 
	end 
    if pogashenie and options.Approve0 then 
        Params.PogashenieDnepr = true 
        Params.PogashenieCommand = PogashenieCommand
    end
	return Params
end

local function placeSignal(position, angles, options, arsFrontName)
    local ent = ents.Create("gmod_track_signal")
    ent:SetPos(position)
    ent:SetAngles(angles)
    ent:Spawn()

    ent.Name = options.Name
    if options.NonAutoStop and NEW_ERA then ent.NonAutoStop = options.NonAutoStop end
	if options.RouteNumberSetup then ent.RouteNumberSetup = options.RouteNumberSetup end
	if options.RouteNumber then ent.RouteNumber = options.RouteNumber end
    if SOKOLKA and sokolka_st[options.Name] and not NEW_ERA then 
        ent.LensesStr = sokolka_st[options.Name]
    else
        ent.LensesStr = options.LensesStr
    end
    if not NEW_ERA and string.sub(options.Name, 1, 1) == 'M' then ent.LensesStr = "RR" end
	if options.Approve0 then ent.Approve0 = options.Approve0 end
    if options.ARSOnly then ent.ARSOnly = options.ARSOnly end
    if options.DoubleL then ent.DoubleL = options.DoubleL end
	if options.PassOcc then ent.PassOcc = options.PassOcc end
    if options.Double then ent.Double = options.Double end
    if options.Left then ent.Left = options.Left end
    if not NEW_ERA and options.Kanava then ent.Left = true end
	if options.TwoToSix ~= false and TwoToSix then ent.TwoToSix = true end
	ent.Routes = options.Routes --({
    --    {
    --        NextSignal = "*",
    --        ARSCodes = options.ARSCodes,
    --        Lights = options.Lights,
    --    },
    --})
    if kalina and TwoToSix then
        if not kalina_stay[options.Name] then ent.ARSOnly = true 
        elseif kalina_stay[options.Name] ~= true then ent.LensesStr = kalina_stay[options.Name] 
        end
    end

    if options.PogashenieLights then -- замена линз при погашении
        local Routes = istable(options.PogashenieLights[2]) and options.PogashenieLights[2] or {1}
        local cleanStr = ent.LensesStr:gsub("[^BWRYGX]", "")
        local pos = cleanStr:find(options.PogashenieLights[1], 1, true)

        for _, v in ipairs(Routes) do
            ent.Routes[v].PogashenieLights = setPogashenieLights(ent.Routes[v].Lights, pos, options.PogashenieLights[3], options.PogashenieLights[4])
        end
    end      

    if NEW_ERA then 
        ent.Params = editParams(options, arsFrontName)
        ent.SignalType = options.SignalType ~= 0 and options.SignalType or sigType 
        if SOKOLKA and (ent.Name == '162M' or ent.Name == '171M') then ent.Params.Street = true end
    else 
        ent.SignalType = 0 
    end

    if surface then 
        ent.Routes[1].RezabARS = '1'
    end
    
    if NEW_ERA and not options.noPogashenie and (not options.ARSOnly or DneprPogash) and pogashenie then
        ent.Params.PogashenieCommand = PogashenieCommand
        
        if not ent.Routes[1].PogashenieLights and not options.ARSOnly and not ent.Routes[1].noPogashenie then 
            ent.Routes[1].PogashenieLights = "0" 
        end
        if DneprPogash then ent.Params.PogashenieDnepr = true end
    end

    if options.Reducere then
        local i = 2
        local freq = istable(options.Reducere) and options.Reducere[2] or 4
        local switch = istable(options.Reducere) and tostring(options.Reducere[1]) or options.Reducere

        ent.Routes[i] = ent.Routes[i] or {}
        ent.Routes[i].Lights  = ent.Routes[i].Lights  or ent.Routes[1].Lights
        ent.Routes[i].ARSCodes = ent.Routes[i].ARSCodes or reducere(ent.Routes[1].ARSCodes, freq)
        ent.Routes[i].Switches  = ent.Routes[i].Switches  or switch
        ent.Routes[i].NextSignal = ent.Routes[i].NextSignal or ent.Routes[1].NextSignal
        ent.Routes[i].PogashenieLights = ent.Routes[i].PogashenieLights or ent.Routes[1].PogashenieLights
    end  

    --[[if R50_MODE then
        ent.IsolateSwitches = ent.IsolateSwitches or {}
    end

    if R50_MODE then
        ent.IsolateSwitches.FrontArsName = options.FrontArsName
        ent.IsolateSwitches.SlowBlinking = true
    end

    if R50_MODE and options.Invisible then
        ent.IsolateSwitches.Invisible = true
        ent.IsolateSwitches.UnderHeadSign = true
        ent.IsolateSwitches.HeadsHeightOffset = -20
        ent.IsolateSwitches.HeadsXOffset = options.HeadsXOffset
        ent.IsolateSwitches.CenteredArsName = true
    end

    if R50_MODE and options.Back then
        ent.IsolateSwitches.HideDTM = true
    end

    if R50_MODE and options.SignalName then
        ent.IsolateSwitches.SignalName = options.SignalName
    end]]

    ent.Lenses = string.Explode("-", ent.LensesStr)
    ent:SendUpdate()
end

--[[function placeAutostop(position, angles, options)
    local ent = ents.Create("gmod_scb_autostop")
    ent:SetPos(position)
    ent:SetAngles(angles)
    ent:SetName(options.Name or "")
    ent:SetNW2String("Name", options.Name or "")
    ent.config = {
        Type = "electric",
        SignalName = options.SignalName or "",
    }

    ent:Spawn()
end]]

local function placeAutostopNewEra(position, angles, options)
    local ent = ents.Create("gmod_track_autostop")
    ent:SetPos(position)
    ent:SetAngles(angles + angle_mirror)
    ent.SignalLink = options.SignalName or ""
    ent.MaxSpeed = 0
    ent.Type = 1

    ent:Spawn()
end

--[[function placeRay(position, angles, options, trackID, trackX)
    local ent = ents.Create("gmod_vitromod_ray")
    ent:SetPos(position)
    ent:SetAngles(angles)
    ent:SetName(options.Name or "")
    ent:SetNW2String("Name", options.Name or "")
    ent:SetTrackID(trackID)
    ent:SetTrackX(trackX)
    ent:SetAdjacentSignalName(options.AdjacentSignalName or "")
    ent:SetRequiredSpeed(options.RequiredSpeed or 0)
    -- ent:SetNW2String("Name", options.Name or "")
    -- ent.config = {
    --     Type = "ray",
    --     SignalName = options.Name or "",
    -- }
    ent:Spawn()
end]]

importSignalData = function(fileName, trackID, deleteAutostop)
    --for k, v in pairs(ents.FindByClass("gmod_scb_autostop")) do
    --    local signal = v.Signal
    --    if signal and signal.TrackPosition and signal.TrackPosition.path.id == trackID then v:Remove() end
    --end

    if deleteAutostop then
		for _, v in pairs(ents.FindByClass("gmod_track_autostop")) do
			local signal = v.Sig
			if signal and signal.TrackPosition and signal.TrackPosition.path.id == trackID then v:Remove() end
		end
	end

    for _, v in pairs(ents.FindByClass("gmod_track_signal")) do
        if v.TrackPosition and v.TrackPosition.path.id == trackID then v:Remove() end
    end

    --for k, v in pairs(ents.FindByClass("gmod_vitromod_ray")) do
    --    if v.GetTrackID() == trackID then v:Remove() end
    --end

    Metrostroi.UpdateSignalEntities()
    Metrostroi.PostSignalInitialize()
    local json = file.Read("metrostroi_data/calc/" .. maps[curMap].folder .. '/' .. fileName, "DATA")
    local signals = util.JSONToTable(json)
    for k, signal in pairs(signals) do
        if signal.IsRay then continue end

        local rerailTrace = getSignalTrackRerailTrace(trackID, signal.x, signal.Back or false)
        if not rerailTrace then
            print("Failed to get rerail trace for signal: ", signal.Name)
            continue
        end

        if signal.IsAutostop and NEW_ERA then
        --    if R50_MODE then
        --        local position, angles = getAutostopTrackPositionAngles(rerailTrace)
        --        placeAutostop(position, angles, signal)
        --    elseif NEW_ERA then
                local position, angles = getAutostopNewEraTrackPositionAngles(rerailTrace)
                placeAutostopNewEra(position, angles, signal)
        --    end
        --elseif signal.IsRay then
        --    if not RAYS then continue end
        --    local position, angles = getRayTrackPositionAngles(rerailTrace)
        --    placeRay(position, angles, signal, trackID, signal.x)
        else
        --    if signal.Invisible and not signal.HeadsXOffset then
        --        local wallLength, wallTrace = getWallTraceLength(trackID, signal.x, signal.Back or false)
        --        signal.HeadsXOffset = Either(wallTrace.Hit, wallLength - 154.25, 19)
        --    end

            local position, angles = getSignalTrackPositionAngles(rerailTrace)
            placeSignal(position, angles, signal, k)
        end
    end

    Metrostroi.UpdateSignalEntities()
    Metrostroi.PostSignalInitialize()
end


--[[
local element = '2'

local data = {
    "2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-2-1", 
    '004467', '004467', '004467', '00447', '0046'
}

local _, count = string.gsub(data[1], element, "")
local result = string.rep("0", count) .. "4"
print(result)

local function printTrackData(inputTable)
    local patternStr = inputTable[1]
    local delayCount = 0
    for part in string.gmatch(patternStr, "[^%-]+") do
        if part == element then
            delayCount = delayCount + 1
        end
    end

    local occupancy = 0
    for i = #inputTable, 2, -1 do
        local str = inputTable[i]

        if i == 2 then
            print(str)
        else
            local charPos = occupancy + 1 
            
            if charPos < #str then
                local prefix = string.sub(str, 1, charPos - 1)
                local targetChar = string.sub(str, charPos, charPos)
                local maxChar = string.sub(str, -1) 

                local delayedPart = string.rep(targetChar, delayCount + 1)
                print(prefix .. delayedPart .. maxChar)
            else
                print(str)
            end
        end

        occupancy = occupancy + 1
    end
end

printTrackData(data)

]]

--[[concommand.Add( "metrostroi_signal_import", function(ply, args)
    if IsValid(ply) and not ply:IsAdmin() then return end
    importSignalData(args[1], tonumber(args[2]))
end )]]

if maps[curMap] then maps[curMap].func() else print('Current map is not in tge config') end