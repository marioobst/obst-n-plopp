# Bildherkunft – OBST ’n PLOPP

Am **28. November 2026** wurden vier eigene Rasterillustrationen für das neue Obst-Bubble-Spiel erstellt. Verwendet wurde das **integrierte Imagegen-Werkzeug** im Standardmodus, ohne CLI-Fallback und ohne externen API-Schlüssel.

## Ausgelieferte Dateien

| Motiv | Datei im Repository | Maße | Dateigröße |
| --- | --- | --- | --- |
| Titelmotiv mit dem endgültigen Namen OBST ’n PLOPP | `assets/cover.jpg` | 1200 × 630 Pixel | 366.732 Byte |
| Sonniger Obstgarten | `assets/orchard.jpg` | 1200 × 1000 Pixel | 269.813 Byte |
| Sommerwiese | `assets/meadow.jpg` | 1200 × 1000 Pixel | 237.038 Byte |
| Abendgarten | `assets/dusk.jpg` | 1200 × 1000 Pixel | 215.846 Byte |

Die PNG-Ausgaben wurden mit macOS-`sips` auf diese Zielmaße skaliert und als JPEG mit Qualitätswert 86 exportiert. Die Originale blieben am Imagegen-Ausgabeort erhalten. Es wurden keine Bilder aus fremden Spielen übernommen. Das bestehende eigene Obstfangen-Titelmotiv diente bei der gestalterischen Planung als Stilreferenz; es wurde dabei nicht verändert.

Das Titelbild ist eine Werbeillustration, kein Gameplay-Screenshot. Die drei Hintergründe enthalten keine Benutzeroberfläche, keine Spielfrüchte und keinen Titel. Ihre offene, kontrastarme Mitte ist für separat gezeichnete Spielobjekte vorgesehen. Mario und Aik sind in diesen vier Motiven nicht abgebildet.

## Originalausgaben

Basisverzeichnis: `$CODEX_HOME/generated_images/01a22175-3700-76d1-afda-814341685106/`

- Erste Titelversion: `exec-10756f7d-d7de-4fb9-bd9e-48b3e1eb18e0.png`
- Endgültiges Titelmotiv nach Anpassung des Namens: `exec-df686c87-7685-43af-9485-3d0e8471f49c.png`
- Obstgarten: `exec-8de7f18d-bbb5-4180-999c-ba11763bdae3.png`
- Sommerwiese: `exec-fb1a7fac-71f2-4d35-a249-0f68961c2eab.png`
- Abendgarten: `exec-4f8a445a-037f-46ab-bcb6-808d0a2d651f.png`

Die erste Titelversion wurde noch mit dem Arbeitstitel OBSTPLOPP generiert. Nach Marios Namensänderung wurde das Motiv mit dem integrierten Bildwerkzeug auf **OBST ’n PLOPP** angepasst. Ausgeliefert wird ausschließlich diese endgültige Version.

## Vollständiger Prompt – ursprüngliches Titelmotiv

```text
Use case: stylized-concept
Asset type: premium independent browser game cover, wide 1200x630 composition.
Primary request: an original beautiful tactile storybook cover for a fruit bubble shooter game named OBSTPLOPP.
Scene/backdrop: sunny orchard with rounded sculptural fruit trees framing far sides, softly layered green hills, fresh grass and a mint-blue sky with creamy clouds.
Subject: a small warmly crafted wooden fruit launcher shaped like a charming low wicker basket at bottom center, with a red apple ready inside; above it six appealing recognizable fruit (apple, pear, orange, lemon, cherries, strawberry) each enclosed inside an elegant thin translucent iridescent soap bubble. The bubbles form a loose joyful arc below and around the title, not a crowded grid. Fruit are lovingly illustrated with subtle friendly expressions.
Style/medium: polished softly sculptural 3D storybook illustration, tactile matte natural materials, delicate painterly details, warm sunlight, rich color and soft ambient occlusion, premium indie game art direction consistent with a sunlit fruit-catching orchard. No emoji style.
Composition/framing: landscape about 1.9:1. Clear generous upper title area. All text and key subjects inside a 6% safe margin. Strong simple readable silhouettes and thumbnail legibility.
Text (verbatim): "OBSTPLOPP" in large playful flowing rounded warm cream letters with tasteful dimensional leaf-green shadow; spell O B S T P L O P P exactly. One word only, no punctuation. No other text.
Constraints: original artwork, no existing game characters, no real people, no real brands, no watermark, no UI or screenshot statistics, opaque background.
```

## Vollständiger Bearbeitungsprompt – endgültiger Titel

Eingabebild: die oben genannte erste Titelversion, zuvor visuell geprüft.

```text
Use case: text-localization
Asset type: premium browser game cover, retain the original wide composition.
Edit target: the supplied original orchard fruit-bubble cover.
Primary request: change ONLY the title from OBSTPLOPP to exactly "OBST ’n PLOPP".
Text (verbatim): "OBST ’n PLOPP" — uppercase OBST, a curved apostrophe before a lowercase n, uppercase PLOPP. The lowercase n must be smaller but clearly legible. Words must be separated. The title may use two balanced lines if needed: OBST on the first and ’n PLOPP on the second.
Preserve: existing premium cream rounded dimensional lettering and green shadow style, the cheerful six fruit in translucent bubbles, wicker/wooden launcher, orchard trees, hills, sky, composition, materials, sunlight and all other illustration content.
Constraints: remove the previous title fully, render the new exact wording once only, no additional text, watermark, logo, frame or UI. Keep the letters comfortably inside a 6% safe margin. Opaque background.
```

## Vollständiger Prompt – Obstgarten

```text
Use case: stylized-concept
Asset type: calm nearly square 1200x1000 background for an original fruit bubble shooter.
Primary request: a beautiful sparse sunny orchard landscape behind separately drawn bubble sprites. The central 65% must be open quiet pale mint-blue sky from the top down to the lower meadow edge, with minimal low-contrast cloud texture.
Scene/backdrop: rounded softly sculptural fruit-tree foliage and trunks only at extreme left and extreme right edges; distant orchard rows and softly blurred rolling hills confined to the lowest 15%; a narrow grassy meadow at the bottom.
Style/medium: premium tactile softly sculptural storybook game art, natural matte materials, delicate painterly detail, warm summer sunlight, gentle ambient depth, vibrant green framing and a very quiet open center.
Composition/framing: landscape nearly square; all branches and detailed shapes within the outside 15% side margins or bottom 15%. No branches crossing the center. No large central subject or bright sun disk.
Text: none.
Constraints: no text, letters, numbers, logo, watermark, people, characters, animals, basket, launcher, loose floating fruit, bubbles, or user interface. Original opaque landscape only.
```

## Vollständiger Prompt – Sommerwiese

```text
Use case: stylized-concept
Asset type: calm nearly square 1200x1000 background for an original fruit bubble shooter.
Primary request: a beautiful sparse summer meadow behind separately drawn bubble sprites. The central 65% must be open quiet pale powder-blue and cream sky from the top down to the lower meadow edge.
Scene/backdrop: lush softly sculptural meadow grasses, daisies, tiny cornflowers and delicate pink wildflowers concentrated at the far outside left/right edges and bottom; very distant softly blurred green hill contours in the lowest 15%; warm midsummer afternoon atmosphere.
Style/medium: premium tactile softly sculptural storybook game art matching a sunny orchard world, natural matte materials, delicate painterly detail, warm sunlight, gentle depth. The field center stays uncluttered and low contrast.
Composition/framing: landscape nearly square; all detailed plants and flowers are confined to outside 15% side margins and bottom 15%. No central subject, no towering flowers crossing the center, no bright sun disk.
Text: none.
Constraints: no text, letters, numbers, logo, watermark, people, characters, animals, basket, launcher, loose floating fruit, bubbles, or user interface. Original opaque landscape only.
```

## Vollständiger Prompt – Abendgarten

```text
Use case: stylized-concept
Asset type: calm nearly square 1200x1000 background for an original fruit bubble shooter.
Primary request: a beautiful sparse twilight orchard behind separately drawn bubble sprites. The central 65% must be open quiet muted soft lilac and dusk-blue sky, not black and not detailed, with just a faint diffuse sunset glow near the very low horizon.
Scene/backdrop: rounded sculptural orchard tree silhouettes and foliage frame only extreme left/right edges; distant soft lavender hills confined to bottom 15%; a narrow dusky sage meadow below. A few tiny warm firefly lights glow only beside the trees in extreme outer margins, never through the center.
Style/medium: premium tactile softly sculptural storybook game art matching a sunny orchard series, delicate painterly details, natural matte materials, peaceful early evening atmosphere, gentle indigo/lilac/sage palette and restrained warm amber edges. Mid-light low-contrast center keeps separately drawn fruit legible.
Composition/framing: landscape nearly square. All detailed shapes confined to outside 15% side margins or bottom 15%. No branches across central sky, no central moon or sun, no stars scattered across center.
Text: none.
Constraints: no text, letters, numbers, logo, watermark, people, characters, animals, basket, launcher, loose floating fruit, bubbles, or user interface. Original opaque landscape only.
```

## Sichtprüfung und Rechte

Originale und endgültige JPEG-Dateien wurden visuell geprüft. Der endgültige Titel enthält OBST, einen Apostroph vor dem kleinen n und PLOPP. Alle drei Spielhintergründe sind textfrei; Bäume beziehungsweise Blumen bleiben an den Rändern, die Mitte bleibt frei. Die Abendwelt enthält wenige Glühlichter an den Außenrändern.

Diese Rasterillustrationen sind keine pauschale Freigabe durch die MIT-Quellcodelizenz. Rechte an Namen, Marken und persönlichkeitsbezogenen Motiven bleiben gesondert zu beachten. Für eine Weiterverwendung der Bilder bitte Mario über die veröffentlichten Kontaktdaten ansprechen. Ein Besuch des fertigen Spiels löst keine Bildgenerierung aus und kontaktiert keinen KI-Bilddienst.
