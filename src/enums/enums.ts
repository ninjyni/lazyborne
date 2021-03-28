export enum Nemesis {
    // Core set
    Carapace_Queen = "Carapace Queen",
    Crooked_Mask = "Crooked Mask",
    Prince_of_Gluttons = "Prince of Gluttons",
    Rageborne = "Rageborne",
    // The New Age
    Fenrix = "Fenrix",
    Ageless_Walker = "Ageless Walker",
    Arachnos = "Arachnos",
    Maggoth = "Maggoth"
}

export enum Mage {
    // Core set
    Adelheim = "Adelheim",
    Brama = "Brama",
    Jian = "Jian",
    Kadir = "Kadir",
    Lash = "Lash", // Shuffle any player's turn order card into the turn order deck. Quartz shard: Reveal the top card of the turn order deck. You may place that card on the bottom or the top of the turn order deck.
    Mist = "Mist",
    Phaedraxa = "Phaedraxa",
    Xaxos = "Xaxos", // Reveal the turn order card and return the revealed cards in any order.
    // The New Age
    Claudia = "Claudia",
    Gygar = "Gygar",
    Lost = "Lost",
    Rhia = "Rhia",
    Sahala = "Sahala",
    Soskel = "Soskel",
    Talix = "Talix",
    Taqren = "Taqren"
}

export enum Gem {
    // Core set
    Vriswood_Amber = "V'riswood Amber",
    Diamond_Cluster = "Diamond Cluster",
    Burning_Opal = "Burning Opal",
    Jade = "Jade",
    Clouded_Sapphire = "Clouded Sapphire",
    Searing_Ruby = "Searing Ruby",
    Sifters_Pearl = "Sifter's Pearl",
    // The New Age
    Resonant_Pearl = "Resonant Pearl",
    Exogranite = "Exogranite",
    Lurking_Sionite = "Lurking Sionite",
    Recurring_Jasper = "Recurring Jasper",
    Energized_Rubidium = "Energized Rubidium",
    Unrefined_Blaststone = "Unrefined Blaststone"
}

export enum Relic {
    // Core set
    Blasting_Staff = "Blasting Staff",
    Focusing_Orb = "Focusing Orb",
    Mages_Talisman = "Mage's Talisman",
    Unstable_Prism = "Unstable Prism",
    Flexing_Dagger = "Flexing Dagger",
    Bottled_Vortex = "Bottled Vortex",
    // The New Age
    Marble_Galaxy = "Marble Galaxy",
    Galvanized_Bauble = "Galvanized Bauble",
    Caged_Fire = "Caged Fire",
    Pain_Conduit = "Pain Conduit",
    Aether_Conduit = "Aether Conduit",
    Link_Conduit = "Link Conduit",
    Well_of_Energy = "Well of Energy"
}

export enum Spell {
    // Core set
    Amplify_Vision = "Amplify Vision",
    Dark_Fire = "Dark Fire",
    Oblivion_Swell = "Oblivion Swell",
    Wildfire_Whip = "Wildfire Whip",
    Feral_Lighting = "Feral Lightning",
    Planar_Insight = "Planar Insight",
    Ignite = "Ignite",
    Chaos_Arc = "Chaos Arc",
    Consuming_Void = "Consuming Void",
    Lava_Tendril = "Lava Tendril",
    Essence_Theft = "Essence Theft",
    Arcane_Nexus = "Arcane Nexus",
    Phoenix_Flame = "Phoenix Flame",
    Spectral_Echo = "Spectral Echo",
    // The New Age
    Spirit_Lift = "Spirit Lift",
    Tethered_Darts = "Tethered Darts",
    Reverbating_Shock = "Reverbating Shock",
    Force_Amplifier = "Force Amplifier",
    Fatal_Harmony = "Fatal Harmony",
    Bouncing_Boom = "Bouncing Boom",
    Deluge_of_Power = "Deluge of Power",
    Patterned_Strike = "Patterned Strike",
    Imbued_Smash = "Imbued Smash"
}

export enum CardPosition {
    TOP = "Top",
    BOTTOM = "Bottom"
}

export enum ExpansionSet {
    CORE = "Core",
    THE_NEW_AGE = "The New Age"
}

// TODO naming, correct place for this?
export const mageOptions = new Map([
    [ExpansionSet.CORE, [
        Mage.Adelheim,
        Mage.Brama,
        Mage.Jian,
        Mage.Kadir,
        Mage.Lash,
        Mage.Mist,
        Mage.Phaedraxa,
        Mage.Xaxos
    ]],
    [ExpansionSet.THE_NEW_AGE, [
        Mage.Claudia,
        Mage.Gygar,
        Mage.Lost,
        Mage.Rhia,
        Mage.Sahala,
        Mage.Soskel,
        Mage.Talix,
        Mage.Taqren
    ]]
]);

export const nemesisOptions = new Map([
    [ExpansionSet.CORE, [
        Nemesis.Carapace_Queen,
        Nemesis.Crooked_Mask,
        Nemesis.Prince_of_Gluttons,
        Nemesis.Rageborne
    ]],
    [ExpansionSet.THE_NEW_AGE, [
        Nemesis.Fenrix,
        Nemesis.Ageless_Walker,
        Nemesis.Arachnos,
        Nemesis.Maggoth
    ]]
]);

export const gemOptions = new Map([
    [ExpansionSet.CORE, [
        Gem.Vriswood_Amber,
        Gem.Diamond_Cluster,
        Gem.Burning_Opal,
        Gem.Jade,
        Gem.Clouded_Sapphire,
        Gem.Searing_Ruby,
        Gem.Sifters_Pearl
    ]],
    [ExpansionSet.THE_NEW_AGE, [
        Gem.Resonant_Pearl,
        Gem.Exogranite,
        Gem.Lurking_Sionite,
        Gem.Recurring_Jasper,
        Gem.Energized_Rubidium,
        Gem.Unrefined_Blaststone
    ]]
]);

export const relicOptions = new Map([
    [ExpansionSet.CORE, [
        Relic.Blasting_Staff,
        Relic.Focusing_Orb,
        Relic.Mages_Talisman,
        Relic.Unstable_Prism,
        Relic.Flexing_Dagger,
        Relic.Bottled_Vortex
    ]],
    [ExpansionSet.THE_NEW_AGE, [
        Relic.Marble_Galaxy,
        Relic.Galvanized_Bauble,
        Relic.Caged_Fire,
        Relic.Pain_Conduit,
        Relic.Aether_Conduit,
        Relic.Link_Conduit,
        Relic.Well_of_Energy
    ]]
]);

export const spellOptions = new Map([
    [ExpansionSet.CORE, [
        Spell.Amplify_Vision,
        Spell.Dark_Fire,
        Spell.Oblivion_Swell,
        Spell.Wildfire_Whip,
        Spell.Feral_Lighting,
        Spell.Planar_Insight,
        Spell.Ignite,
        Spell.Chaos_Arc,
        Spell.Consuming_Void,
        Spell.Lava_Tendril,
        Spell.Essence_Theft,
        Spell.Arcane_Nexus,
        Spell.Phoenix_Flame,
        Spell.Spectral_Echo
    ]],
    [ExpansionSet.THE_NEW_AGE, [
        Spell.Spirit_Lift,
        Spell.Tethered_Darts,
        Spell.Reverbating_Shock,
        Spell.Force_Amplifier,
        Spell.Fatal_Harmony,
        Spell.Bouncing_Boom,
        Spell.Deluge_of_Power,
        Spell.Patterned_Strike,
        Spell.Imbued_Smash
    ]]
]);