import {
  CrystalCharmIcon,
  FeatherCharmIcon,
  KeyCharmIcon,
  MoonCharmIcon,
  PotionCharmIcon,
  StarCharmIcon,
} from './diaryIcons'

export const diarySections = [
  {
    id: 'about-her',
    title: 'About Her',
    subtitle: 'Moonlit Portrait',
    charmLabel: 'Moon Charm',
    icon: MoonCharmIcon,
    aura: 'from-[#d4bbff]/30 via-[#7a54c7]/20 to-[#f8bfdf]/24',
  },
  {
    id: 'favorite-things',
    title: 'Favorite Things',
    subtitle: 'Treasures & Charms',
    charmLabel: 'Crystal Charm',
    icon: CrystalCharmIcon,
    aura: 'from-[#d6c0ff]/32 via-[#8b61db]/22 to-[#f7d9f7]/24',
  },
  {
    id: 'dreams-goals',
    title: 'Dreams & Goals',
    subtitle: 'Future Spells',
    charmLabel: 'Star Charm',
    icon: StarCharmIcon,
    aura: 'from-[#e2ccff]/28 via-[#7d5dd1]/20 to-[#f7c5e1]/22',
  },
  {
    id: 'memories',
    title: 'Memories',
    subtitle: 'Pressed Between Pages',
    charmLabel: 'Feather Charm',
    icon: FeatherCharmIcon,
    aura: 'from-[#dfc9ff]/28 via-[#7757bc]/18 to-[#ffcfe4]/22',
  },
  {
    id: 'secret-messages',
    title: 'Secret Messages',
    subtitle: 'Locked Notes',
    charmLabel: 'Key Charm',
    icon: KeyCharmIcon,
    aura: 'from-[#dcc1ff]/30 via-[#6a4db3]/20 to-[#ffc5e5]/24',
  },
  {
    id: 'written-in-the-stars',
    title: 'Written in the Stars',
    subtitle: 'Final Prophecy',
    charmLabel: 'Potion Charm',
    icon: PotionCharmIcon,
    aura: 'from-[#e8d1ff]/32 via-[#8662d0]/20 to-[#ffd1e7]/24',
  },
]