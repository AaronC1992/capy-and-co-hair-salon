import type { ReactNode } from 'react'
import { createLook } from '../game/model'
import { freshScene } from '../game/photoBooth'
import { Capybara } from './Capybara'
import { Icon } from './Icon'
import { NailPlate, PolishBrush } from './NailArt'
import { OutfitIcon } from './Outfit'
import { PhotoScene } from './PhotoScene'

const mochi = createLook('mochi')
const trimmed = { ...mochi, hair: mochi.hair.map((strand) => ({ ...strand, length: strand.length * 0.55 })) }
const dressed = { ...mochi, outfit: 'raincoat' } as const
const photo = { ...freshScene(), background: 'party', frame: 'hearts' } as const

function Example({ label, action, result }: { label: string; action: ReactNode; result: ReactNode }) {
  return <div className="guide-example" role="img" aria-label={label}>
    <div className="guide-action" aria-hidden="true">{action}</div>
    <Icon name="arrow" size={22} />
    <div className="guide-result" aria-hidden="true">{result}</div>
  </div>
}

export function PlayGuide() {
  return <div className="play-guide">
    <Example label="Drag the scissors across the hair to trim it."
      action={<>
        <Capybara look={mochi} portrait graphics="low" />
        <span className="guide-cut"><Icon name="snip" size={28} /><Icon name="arrow" size={20} /></span>
      </>}
      result={<Capybara look={trimmed} portrait graphics="low" mood="happy" />} />
    <Example label="Tap an outfit to put it on."
      action={<span className="guide-pick"><OutfitIcon outfit="raincoat" /><Icon name="tap" size={32} /></span>}
      result={<Capybara look={dressed} graphics="low" />} />
    <Example label="Touch a nail with the polish brush to paint it."
      action={<svg viewBox="-35 -66 92 102" aria-hidden="true"><NailPlate color={null} /><g transform="translate(4 -5)"><PolishBrush color="Peony" /></g></svg>}
      result={<svg viewBox="-35 -42 70 77" aria-hidden="true"><NailPlate color="Peony" /></svg>} />
    <Example label="Tap the camera in the photo booth to save a picture."
      action={<span className="guide-pick"><span className="guide-camera"><Icon name="camera" size={35} /></span><Icon name="tap" size={32} /></span>}
      result={<PhotoScene look={dressed} scene={photo} />} />
  </div>
}
