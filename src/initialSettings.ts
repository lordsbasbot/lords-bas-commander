export const initialBotSettings = {
  "castleName": "",
  "connectionSettings": {
    "savedProxy": "",
    "isTaiwan": false,
    "resetConnection": true,
    "reconnectTime": 5,
    "workerSpeed": 1000,
    "cmdInterval": 2000
  },
  "miscSettings": {
    "useResourceFromBag": true,
    "useVipPoints": true,
    "useExpItems": true,
    "autoOpenChests": true,
    "useStarScrolls": false,
    "autoTreasureTrove": true,
    "autoMysteryBox": true,
    "autoAdminQuest": true,
    "autoGuildQuest": true,
    "autoTerritoryQuest": true,
    "autoLoginGifts": true,
    "adventureLog": true,
    "sendGuildHelp": true,
    "requestGuildHelp": true,
    "autoGifts": true,
    "autoFortune": true,
    "guildChallenge": true,
    "autoArtifactChests": true
  },
  "speedupSettings": {
    "useSpeedups": false,
    "onlyForConstruction": true,
    "waitForHelp": true,
    "researchSpeedup": false,
    "trainingSpeedup": false,
    "wallSpeedup": false
  },
  "mazeSettings": {
    "autoMaze": true,
    "freeOnly": true
  },
  "magnateSettings": {
    "autoMagnate": true,
    "freeOnly": true
  },
  "eventSettings": {
    "guildFestival": true,
    "frostyCommissions": false,
    "pinball": false,
    "lottery": false,
    "fireworks": false,
    "others": false
  },
  "gatherSettings": {
    "gatherResources": true,
    "maxArmysToSend": 0,
    "leaveSpareArmy": true,
    "spareArmyAmount": 1,
    "useGatherGear": true,
    "recallCamps": true,
    "targetHigherLevel": true,
    "onlyGatherFull": false,
    "ignoreLevelForGems": true,
    "gatherLowestResources": false,
    "levelsToGather": [false, false, true, true, true, true],
    "typesToGather": [false, true, true, true, true, true],
    "maxSearchArea": 5,
    "maxWalkTime": 12,
    "sendingDelay": 2,
    "tileMinimum": 2000
  },
  "rallySettings": {
    "joinRallies": true,
    "rallyLimit": 4,
    "maxWalkTime": 10,
    "levelsToJoin": [false, false, false, false, true, true, false, false, false, false],
    "failIfLabFull": true,
    "avoidFullNests": true,
    "dontSendSiege": true,
    "dontSendT5": true,
    "oneType": false,
    "addBuffers": false,
    "maxRallyTime": "2 hours",
    "extraSpace": 50,
    "rejoinWaitTime": 10,
    "transmuteEssences": true,
    "minEssenceLevel": 19
  },
  "monsterSettings": {
    "autoHunting": true,
    "maxWalkTime": 60,
    "huntSendDelay": 1000,
    "useSharpPrey": true,
    "sendMonstersToChat": false,
    "avoidConflict": true,
    "avoidGuildConflict": true,
    "huntPriority": "Full Health",
    "levelsToHunt": [false, true, false, false, false],
    "attackType": { "magic": true, "physical": true, "mdefHigh": false, "pdefHigh": false },
    "minEnergyPercent": 80,
    "comboPrediction": true,
    "oneKillHunt": true,
    "heroType": "Selected"
  },
  "protectionSettings": {
    "alwaysOpenShield": true,
    "shieldRandomTime": 5,
    "redeployShieldBelowMins": 240,
    "useLongerShieldsFirst": false,
    "shieldWhenRallied": true,
    "shieldWhenScouted": false,
    "shieldWhenAttacked": true,
    "antiScout": false,
    "recallGatherTroopsWhenUnderAttack": true,
    "shelterType": "Abrigo Total"
  },
  "troopSettings": {
    "autoTrainTroops": true,
    "rotateTraining": true,
    "autoHealTroops": true,
    "autoHealSanctuary": false,
    "trainingLimit": 0,
    "categories": {
      "infantaria": true,
      "atiradores": true,
      "cavalaria": true,
      "cerco": false,
      "t1": false,
      "t2": false,
      "t3": false,
      "t4": true,
      "t5": true
    }
  },
  "researchSettings": {
    "autoResearch": true,
    "useTargetTable": true,
    "useTechnolabes": false,
    "categories": {
      "economia": true,
      "defesa": false,
      "militar": true,
      "cacaMons": true,
      "evoluirDefesas": false,
      "atualizarForcaMilitar": false,
      "liderancaExercito": false,
      "comandoMilitar": false,
      "familiares": false,
      "batalhasFamiliar": false,
      "selos": false,
      "batalhasWonder": false,
      "equipamento": false,
      "batalhasAvancadasWonder": false,
      "despertarMagico": false,
      "dueloGuilda": false
    }
  },
  "buildSettingsNew": {
    "autoBuild": true,
    "autoUpgrade": true,
    "categories": {
      "nenhum": true,
      "fazenda": false,
      "minas": false,
      "serraria": false,
      "pedreira": false,
      "casarao": false,
      "caserna": false,
      "enfermaria": false,
      "ginasio": false,
      "fontes": false
    }
  },
  "heroSettings": {
    "autoStage": true,
    "sweepStages": true,
    "sweepType": "Normal",
    "useStamina": true,
    "autoHireHeroes": true,
    "autoColosseum": true,
    "heroList": ""
  },
  "familiarSettings": {
    "autoPact": true,
    "pact2A": true,
    "pact2B": true,
    "pact3": true,
    "pact4": false,
    "autoTrain": true,
    "autoEnhance": true,
    "autoAwaken": true,
    "shattering": true,
    "familiarList": ""
  }
};
