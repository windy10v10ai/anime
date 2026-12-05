'use strict';
var imagefile = {
  npc_dota_hero_meepo: 'file://{images}/heroes/npc_dota_hero_meepo_custom.png',
  npc_dota_hero_techies: 'file://{images}/heroes/npc_dota_hero_techies_custom.png',
  npc_dota_hero_broodmother: 'file://{images}/heroes/npc_dota_hero_broodmother_custom.png',
  npc_dota_hero_visage: 'file://{images}/heroes/npc_dota_hero_visage_custom.png',
  npc_dota_hero_chen: 'file://{images}/heroes/npc_dota_hero_chen_custom.png',
  npc_dota_hero_pangolier: 'file://{images}/heroes/npc_dota_hero_pangolier_custom.png',
  npc_dota_hero_phantom_lancer: 'file://{images}/heroes/npc_dota_hero_phantom_lancer_custom.png',
  npc_dota_hero_brewmaster: 'file://{images}/heroes/npc_dota_hero_brewmaster_custom.png',
  npc_dota_hero_dark_seer: 'file://{images}/heroes/npc_dota_hero_dark_seer_custom.png',
  npc_dota_hero_abaddon: 'file://{images}/heroes/npc_dota_hero_abaddon_custom.png',
  npc_dota_hero_axe: 'file://{images}/heroes/npc_dota_hero_axe_custom.png',
  npc_dota_hero_batrider: 'file://{images}/heroes/npc_dota_hero_batrider_custom.png',
  npc_dota_hero_beastmaster: 'file://{images}/heroes/npc_dota_hero_beastmaster_custom.png',
  npc_dota_hero_bloodseeker: 'file://{images}/heroes/npc_dota_hero_bloodseeker_custom.png',
  npc_dota_hero_bounty_hunter: 'file://{images}/heroes/npc_dota_hero_bounty_hunter_custom.png',
  npc_dota_hero_chaos_knight: 'file://{images}/heroes/npc_dota_hero_chaos_knight_custom.png',
  npc_dota_hero_clinkz: 'file://{images}/heroes/npc_dota_hero_clinkz_custom.png',
  npc_dota_hero_crystal_maiden: 'file://{images}/heroes/npc_dota_hero_crystal_maiden_custom.png',
  npc_dota_hero_dazzle: 'file://{images}/heroes/npc_dota_hero_dazzle_custom.png',
  npc_dota_hero_death_prophet: 'file://{images}/heroes/npc_dota_hero_death_prophet_custom.png',
  npc_dota_hero_disruptor: 'file://{images}/heroes/npc_dota_hero_disruptor_custom.png',
  npc_dota_hero_doom_bringer: 'file://{images}/heroes/npc_dota_hero_doom_bringer_custom.png',
  npc_dota_hero_dragon_knight: 'file://{images}/heroes/npc_dota_hero_dragon_knight_custom.png',
  npc_dota_hero_drow_ranger: 'file://{images}/heroes/npc_dota_hero_drow_ranger_custom.png',
  npc_dota_hero_earthshaker: 'file://{images}/heroes/npc_dota_hero_earthshaker_custom.png',
  npc_dota_hero_enchantress: 'file://{images}/heroes/npc_dota_hero_enchantress_custom.png',
  npc_dota_hero_faceless_void: 'file://{images}/heroes/npc_dota_hero_faceless_void_custom.png',
  npc_dota_hero_furion: 'file://{images}/heroes/npc_dota_hero_furion_custom.png',
  npc_dota_hero_grimstroke: 'file://{images}/heroes/npc_dota_hero_grimstroke_custom.png',
  npc_dota_hero_hoodwink: 'file://{images}/heroes/npc_dota_hero_hoodwink_custom.png',
  npc_dota_hero_invoker: 'file://{images}/heroes/npc_dota_hero_invoker_custom.png',
  npc_dota_hero_juggernaut: 'file://{images}/heroes/npc_dota_hero_juggernaut_custom.png',
  npc_dota_hero_keeper_of_the_light:
    'file://{images}/heroes/npc_dota_hero_keeper_of_the_light_custom.png',
  npc_dota_hero_kez: 'file://{images}/heroes/npc_dota_hero_kez_custom.png',
  npc_dota_hero_kunkka: 'file://{images}/heroes/npc_dota_hero_kunkka_custom.png',
  npc_dota_hero_leshrac: 'file://{images}/heroes/npc_dota_hero_leshrac_custom.png',
  npc_dota_hero_lich: 'file://{images}/heroes/npc_dota_hero_lich_custom.png',
  npc_dota_hero_life_stealer: 'file://{images}/heroes/npc_dota_hero_life_stealer_custom.png',
  npc_dota_hero_lina: 'file://{images}/heroes/npc_dota_hero_lina_custom.png',
  npc_dota_hero_lion: 'file://{images}/heroes/npc_dota_hero_lion_custom.png',
  npc_dota_hero_luna: 'file://{images}/heroes/npc_dota_hero_luna_custom.png',
  npc_dota_hero_magnataur: 'file://{images}/heroes/npc_dota_hero_magnataur_custom.png',
  npc_dota_hero_marci: 'file://{images}/heroes/npc_dota_hero_marci_custom.png',
  npc_dota_hero_medusa: 'file://{images}/heroes/npc_dota_hero_medusa_custom.png',
  npc_dota_hero_mirana: 'file://{images}/heroes/npc_dota_hero_mirana_custom.png',
  npc_dota_hero_muerta: 'file://{images}/heroes/npc_dota_hero_muerta_custom.png',
  npc_dota_hero_naga_siren: 'file://{images}/heroes/npc_dota_hero_naga_siren_custom.png',
  npc_dota_hero_necrolyte: 'file://{images}/heroes/npc_dota_hero_necrolyte_custom.png',
  npc_dota_hero_nevermore: 'file://{images}/heroes/npc_dota_hero_nevermore_custom.png',
  npc_dota_hero_night_stalker: 'file://{images}/heroes/npc_dota_hero_night_stalker_custom.png',
  npc_dota_hero_ogre_magi: 'file://{images}/heroes/npc_dota_hero_ogre_magi_custom.png',
  npc_dota_hero_omniknight: 'file://{images}/heroes/npc_dota_hero_omniknight_custom.png',
  npc_dota_hero_oracle: 'file://{images}/heroes/npc_dota_hero_oracle_custom.png',
  npc_dota_hero_phantom_assassin:
    'file://{images}/heroes/npc_dota_hero_phantom_assassin_custom.png',
  npc_dota_hero_phoenix: 'file://{images}/heroes/npc_dota_hero_phoenix_custom.png',
  npc_dota_hero_primal_beast: 'file://{images}/heroes/npc_dota_hero_primal_beast_custom.png',
  npc_dota_hero_puck: 'file://{images}/heroes/npc_dota_hero_puck_custom.png',
  npc_dota_hero_pudge: 'file://{images}/heroes/npc_dota_hero_pudge_custom.png',
  npc_dota_hero_queenofpain: 'file://{images}/heroes/npc_dota_hero_queenofpain_custom.png',
  npc_dota_hero_shadow_shaman: 'file://{images}/heroes/npc_dota_hero_shadow_shaman_custom.png',
  npc_dota_hero_shredder: 'file://{images}/heroes/npc_dota_hero_shredder_custom.png',
  npc_dota_hero_skeleton_king: 'file://{images}/heroes/npc_dota_hero_skeleton_king_custom.png',
  npc_dota_hero_skywrath_mage: 'file://{images}/heroes/npc_dota_hero_skywrath_mage_custom.png',
  npc_dota_hero_slardar: 'file://{images}/heroes/npc_dota_hero_slardar_custom.png',
  npc_dota_hero_snapfire: 'file://{images}/heroes/npc_dota_hero_snapfire_custom.png',
  npc_dota_hero_sniper: 'file://{images}/heroes/npc_dota_hero_sniper_custom.png',
  npc_dota_hero_spectre: 'file://{images}/heroes/npc_dota_hero_spectre_custom.png',
  npc_dota_hero_spirit_breaker: 'file://{images}/heroes/npc_dota_hero_spirit_breaker_custom.png',
  npc_dota_hero_storm_spirit: 'file://{images}/heroes/npc_dota_hero_storm_spirit_custom.png',
  npc_dota_hero_sven: 'file://{images}/heroes/npc_dota_hero_sven_custom.png',
  npc_dota_hero_templar_assassin:
    'file://{images}/heroes/npc_dota_hero_templar_assassin_custom.png',
  npc_dota_hero_tinker: 'file://{images}/heroes/npc_dota_hero_tinker_custom.png',
  npc_dota_hero_tiny: 'file://{images}/heroes/npc_dota_hero_tiny_custom.png',
  npc_dota_hero_troll_warlord: 'file://{images}/heroes/npc_dota_hero_troll_warlord_custom.png',
  npc_dota_hero_undying: 'file://{images}/heroes/npc_dota_hero_undying_custom.png',
  npc_dota_hero_ursa: 'file://{images}/heroes/npc_dota_hero_ursa_custom.png',
  npc_dota_hero_vengefulspirit: 'file://{images}/heroes/npc_dota_hero_vengefulspirit_custom.png',
  npc_dota_hero_venomancer: 'file://{images}/heroes/npc_dota_hero_venomancer_custom.png',
  npc_dota_hero_viper: 'file://{images}/heroes/npc_dota_hero_viper_custom.png',
  npc_dota_hero_void_spirit: 'file://{images}/heroes/npc_dota_hero_void_spirit_custom.png',
  npc_dota_hero_warlock: 'file://{images}/heroes/npc_dota_hero_warlock_custom.png',
  npc_dota_hero_weaver: 'file://{images}/heroes/npc_dota_hero_weaver_custom.png',
  npc_dota_hero_windrunner: 'file://{images}/heroes/npc_dota_hero_windrunner_custom.png',
  npc_dota_hero_wisp: 'file://{images}/heroes/npc_dota_hero_wisp_custom.png',
  npc_dota_hero_witch_doctor: 'file://{images}/heroes/npc_dota_hero_witch_doctor_custom.png',
  npc_dota_hero_zuus: 'file://{images}/heroes/npc_dota_hero_zuus_custom.png',
};

function OnUpdateHeroSelection() {
  for (var teamId of Game.GetAllTeamIDs()) {
    UpdateTeam(teamId);
  }
}

function UpdateTeam(teamId) {
  var teamPanelName = 'team_' + teamId;
  var teamPanel = $('#' + teamPanelName);
  var teamPlayers = Game.GetPlayerIDsOnTeam(teamId);
  teamPanel.SetHasClass('no_players', teamPlayers.length == 0);
  for (var playerId of teamPlayers) {
    UpdatePlayer(teamPanel, playerId);
  }
}

function UpdatePlayer(teamPanel, playerId) {
  var playerContainer = teamPanel.FindChildInLayoutFile('PlayersContainer');
  var playerPanelName = 'player_' + playerId;
  var playerPanel = playerContainer.FindChild(playerPanelName);
  if (playerPanel === null) {
    playerPanel = $.CreatePanel('Image', playerContainer, playerPanelName);
    playerPanel.BLoadLayout(
      'file://{resources}/layout/custom_game/multiteam_hero_select_overlay_player.xml',
      false,
      false,
    );
    playerPanel.AddClass('PlayerPanel');
  }

  var playerInfo = Game.GetPlayerInfo(playerId);
  if (!playerInfo) return;

  var localPlayerInfo = Game.GetLocalPlayerInfo();
  if (!localPlayerInfo) return;

  var localPlayerTeamId = localPlayerInfo.player_team_id;
  var playerPortrait = playerPanel.FindChildInLayoutFile('PlayerPortrait');

  if (playerId == localPlayerInfo.player_id) {
    playerPanel.AddClass('is_local_player');
  }

  if (playerInfo.player_selected_hero !== '') {
    const heroImageCustom = imagefile[playerInfo.player_selected_hero];
    if (heroImageCustom) {
      playerPortrait.SetImage(heroImageCustom);
    } else {
      playerPortrait.SetImage('file://{images}/heroes/' + playerInfo.player_selected_hero + '.png');
    }
    playerPanel.SetHasClass('hero_selected', true);
    playerPanel.SetHasClass('hero_highlighted', false);
  } else if (
    playerInfo.possible_hero_selection !== '' &&
    playerInfo.player_team_id == localPlayerTeamId
  ) {
    const heroImageCustom = imagefile['npc_dota_hero_' + playerInfo.possible_hero_selection];
    if (heroImageCustom) {
      playerPortrait.SetImage(heroImageCustom);
    } else {
      playerPortrait.SetImage(
        'file://{images}/heroes/npc_dota_hero_' + playerInfo.possible_hero_selection + '.png',
      );
    }
    playerPanel.SetHasClass('hero_selected', false);
    playerPanel.SetHasClass('hero_highlighted', true);
  } else {
    playerPortrait.SetImage('file://{images}/custom_game/unassigned.png');
  }

  var playerName = playerPanel.FindChildInLayoutFile('PlayerName');
  playerName.text = playerInfo.player_name;

  playerPanel.SetHasClass('is_local_player', playerId == Game.GetLocalPlayerID());
}

function UpdateTimer() {
  var gameTime = Game.GetGameTime();
  var transitionTime = Game.GetStateTransitionTime();

  var timerValue = Math.max(0, Math.floor(transitionTime - gameTime));

  if (Game.GameStateIsAfter(DOTA_GameState.DOTA_GAMERULES_STATE_HERO_SELECTION)) {
    timerValue = 0;
  }
  $('#TimerPanel').SetDialogVariableInt('timer_seconds', timerValue);

  var banPhaseInstructions = $('#BanPhaseInstructions');
  var pickPhaseInstructions = $('#PickPhaseInstructions');

  var bIsInBanPhase = Game.IsInBanPhase();

  banPhaseInstructions.SetHasClass('Visible', bIsInBanPhase == true);
  pickPhaseInstructions.SetHasClass('Visible', bIsInBanPhase == false);

  $.Schedule(0.1, UpdateTimer);
}

(function () {
  // var bLargeGame = Game.GetAllPlayerIDs().length >= 12;
  var bLargeGame = true;

  var localPlayerTeamId = Game.GetLocalPlayerInfo().player_team_id;
  var first = true;
  var teamsContainer = $('#HeroSelectTeamsContainer');
  var teamsContainer2 = $('#HeroSelectTeamsContainer2');
  $.CreatePanel('Panel', teamsContainer, 'EndSpacer');
  $.CreatePanel('Panel', teamsContainer2, 'EndSpacer');

  var timerPanel = $.CreatePanel('Panel', $.GetContextPanel(), 'TimerPanel');
  timerPanel.BLoadLayout(
    'file://{resources}/layout/custom_game/multiteam_hero_select_overlay_timer.xml',
    false,
    false,
  );

  var nTeamsCreated = 0;
  var nTeams = Game.GetAllTeamIDs().length;
  for (var teamId of Game.GetAllTeamIDs()) {
    var teamPanelToUse = null;
    if (bLargeGame && nTeamsCreated >= nTeams / 2) {
      teamPanelToUse = teamsContainer2;
    } else {
      teamPanelToUse = teamsContainer;
    }

    $.CreatePanel('Panel', teamPanelToUse, 'Spacer');

    var teamPanelName = 'team_' + teamId;
    var teamPanel = $.CreatePanel('Panel', teamPanelToUse, teamPanelName);
    teamPanel.BLoadLayout(
      'file://{resources}/layout/custom_game/multiteam_hero_select_overlay_team.xml',
      false,
      false,
    );
    var teamName = teamPanel.FindChildInLayoutFile('TeamName');
    if (teamName) {
      teamName.text = $.Localize(Game.GetTeamDetails(teamId).team_name);
    }

    var logo_xml = GameUI.CustomUIConfig().team_logo_xml;
    if (logo_xml) {
      var teamLogoPanel = teamPanel.FindChildInLayoutFile('TeamLogo');
      teamLogoPanel.SetAttributeInt('team_id', teamId);
      teamLogoPanel.BLoadLayout(logo_xml, false, false);
    }

    var teamGradient = teamPanel.FindChildInLayoutFile('TeamGradient');
    if (teamGradient && GameUI.CustomUIConfig().team_colors) {
      var teamColor = GameUI.CustomUIConfig().team_colors[teamId];
      teamColor = teamColor.replace(';', '');
      var gradientText =
        'gradient( linear, 0% 0%, 0% 100%, from( ' + teamColor + '40  ), to( #00000000 ) );';
      //			$.Msg( gradientText );
      teamGradient.style.backgroundColor = gradientText;
    }

    if (teamName) {
      teamName.text = $.Localize(Game.GetTeamDetails(teamId).team_name);
    }
    teamPanel.AddClass('TeamPanel');

    if (teamId === localPlayerTeamId) {
      teamPanel.AddClass('local_player_team');
    } else {
      teamPanel.AddClass('not_local_player_team');
    }
    nTeamsCreated = nTeamsCreated + 1;
  }

  $.CreatePanel('Panel', teamsContainer, 'EndSpacer');
  $.CreatePanel('Panel', teamsContainer2, 'EndSpacer');

  OnUpdateHeroSelection();
  GameEvents.Subscribe('dota_player_hero_selection_dirty', OnUpdateHeroSelection);
  GameEvents.Subscribe('dota_player_update_hero_selection', OnUpdateHeroSelection);

  UpdateTimer();
})();
