# yorgeprod

Локальное англоязычное портфолио битмейкера. Стек проекта — React, TypeScript, Vite, Tailwind CSS, Framer Motion и WaveSurfer.js.

## Запуск

Требуется Node.js 22.12 или новее.

```sh
npm ci
npm run dev -- --host 127.0.0.1
npm run build
npm run preview
```

## Обновление контента

- Чтобы добавить свою работу, внесите её в экспортируемый массив `beats` в `src/data/beats.ts`. Укажите уникальный `id`, название, жанр, BPM, тональность и пути к файлам. Поместите MP3 в `public/audio`, изображения в `public/media`. Метка `demo` задаётся для массива `demoBeats`.
- Стоимость и условия лицензий находятся в `src/data/site.ts`. После утверждения цен и условий задайте `licensePreview = false`.
- В `src/data/site.ts` укажите подтверждённые ссылки Telegram, Instagram, SoundCloud и YouTube и при необходимости добавьте контактный email. Исходные адреса составлены по имени yorgeprod.
- Форма формирует черновик, который посетитель может открыть в Telegram, скопировать или открыть в почтовом клиенте при настроенном email. После этого отправку подтверждает сам посетитель.
- Поле `checkoutUrl` направляет посетителя на внешнее оформление лицензии для реального бита. Без этой ссылки сайт предложит запросить лицензию через форму. У демо-битов доступен предварительный просмотр лицензий и запрос на кастомный бит.
- GitHub Actions собирает и публикует сайт при изменениях в основной ветке. Настройка GitHub Pages использует источник GitHub Actions. Адрес сайта, вложенный путь ресурсов и абсолютные адреса для поисковиков и предпросмотра ссылок подставляются при сборке.

## Демо-материалы

Шесть демо-аудиозаписей синтезированы специально для сайта и помечены в каталоге и плеере. Встроенный ImageGen создал исходные изображения. Производные WebP лежат в `public/media/`.

- `hero.webp` — хромированный орбитальный узел справа, кислотно-зелёные лазерные дуги, чёрная плёночная текстура, сетка и свободное пространство слева. Без текста.
- Обложки `night-shift.webp`, `acid-angel.webp`, `afterimage.webp`, `redline.webp`, `low-orbit.webp`, `soft-crash.webp` — сет ночных обложек в эстетике андеграундных релизов. Поверхности с аналоговым зерном, глубокие тени, фиолетовый городской тоннель, зелёный силуэт в худи, синяя автострада со световыми следами, красная лестница, серебристый город с луной и фиолетовый треснувший CRT. Без текста.

### Промпты ImageGen

> Wide 3:2 cinematic website hero background for dark underground New Jazz music producer. Black void, an enormous luminous liquid chrome orbital ribbon knot, like a tangled three-dimensional abstract silver treble mark (not a literal treble clef), highly polished razor-sharp industrial metallic reflections. Ultra-fine acid-green laser wireframe arcs orbit the chrome, one tiny sharp acid green glint to right. Composition CRITICAL the giant silver icon is predominantly on the RIGHT half, 58%-92% across, left 44% mostly pure black negative space for headline type. Main object very defined and dramatically lit with striking silvery white highlights from left-top. Underlying black and charcoal gritty fine analogue grain and a barely visible technical grid, dark independent electronic album visual, restrained, Y2K club flyer editorial artwork, sharp graphic pro design. Full bleed. No words, no letters, no typography, no border.

> Create ONE 3:2 aspect high-resolution image atlas for a premium underground beatmaker site, to be cut on a 3 columns by 2 rows grid into six square record covers. Exactly six separate full-bleed equal square frames; no borders, no text, no typography, no numbers, no watermark. All photographs feel like an independent underground record shop's curated releases, harsh halftone grain, very dark blacks, analog film, art-directed, street culture. Exact cells: top left dark purple neon urban tunnel with one distant vanishing-point glow and shiny wet floor; top center acid green monochrome silhouette of a person from behind in oversized hood in mist and monochrome laser stripe; top right deep midnight blue nocturnal freeway shot with bright white light streaks; bottom left ruby red blurred VHS brutalist stairway; bottom center gritty black and silver city skyline with huge moon; bottom right dark violet abstract macro of a cracked CRT screen.
