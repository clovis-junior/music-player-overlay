# Ornidget --- Guia de personalização CSS do Music Player

> **Documentação oficial de referência para CSS personalizado**\
> Este documento reúne a estrutura do player, os seletores úteis e as
> variáveis CSS identificadas na folha de estilos fornecida.

**Idiomas:** [Português (Brasil)](#pt-br) · [English (United
States)](#en-us) · [Español (España)](#es-es) · [日本語](#ja-jp) ·
[한국어](#ko-kr)

------------------------------------------------------------------------

`<a id="pt-br">`{=html}`</a>`{=html}

# Português (Brasil)

## 1. Visão geral

O Ornidget permite personalizar a aparência do Music Player usando uma
folha de estilos CSS externa. O usuário hospeda seu arquivo `.css` em um
endereço público e informa essa URL na configuração correspondente do
overlay.

Este guia explica como identificar os elementos do player e criar regras
CSS próprias sem depender dos identificadores internos gerados durante a
compilação do projeto.

> **Importante:** esta documentação trata da estrutura visual observada
> no HTML e no CSS de referência. Ela não define parâmetros de URL,
> opções da interface ou comportamentos de JavaScript que não estejam
> descritos aqui.

## 2. Como selecionar os elementos

As classes do HTML recebem sufixos gerados automaticamente pelo processo
de compilação. Esses sufixos não fazem parte do nome conceitual do
elemento e devem ser ignorados ao criar seletores personalizados.

Use seletores de atributo para localizar a parte estável do nome:

-   `[class*="_nome_"]` procura esse trecho em qualquer posição do
    atributo `class`.
-   `[id*="_nome_"]` procura esse trecho em qualquer posição do atributo
    `id`.

Exemplo:

``` css
/* Recomendado: não depende do sufixo gerado */
[class*="_music_album_art_"] {
    border-radius: 12px;
}

/* Também funciona para identificadores */
[id*="_music_title_"] {
    color: #ffffff;
}
```

### Por que usar `*=` em vez de `^=`?

O seletor `[class^="_nome_"]` só corresponde quando o atributo `class`
começa com o texto informado. No player, um elemento pode ter várias
classes no mesmo atributo; a classe que queremos atingir nem sempre é a
primeira.

Por isso, prefira `*=` para as classes e IDs documentados aqui. Para
limitar o alcance de uma regra, combine o seletor do elemento com o
seletor da raiz do player:

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 12px;
}
```

`*=` faz uma busca por trecho de texto, não por uma classe CSS isolada.
Mantenha os nomes específicos, incluindo os sublinhados, e sempre que
possível restrinja a regra à raiz do player para evitar atingir
elementos não relacionados.

## 3. Estrutura do player

A estrutura HTML de referência pode ser entendida nesta ordem:

``` text
Player principal
├── Capa do álbum
│   ├── Imagem da capa
│   └── Mídia animada (quando disponível)
└── Conteúdo do player
    ├── Informações da música
    │   ├── Título
    │   └── Artista
    └── Recursos / rodapé
        ├── Tempos da música
        │   ├── Tempo decorrido
        │   └── Duração total
        └── Barra de progresso
            └── Preenchimento do progresso
```

### Referência de elementos

  -----------------------------------------------------------------------------------
  Seletor estável                                 Função
  ----------------------------------------------- -----------------------------------
  `main[class*="_music_player_"]`                 Raiz do player principal.

  `[class*="_music_player_compact_"]`             Raiz da variante compacta.

  `[class*="_music_player_surface_"]`             Superfície visual auxiliar presente
                                                  na folha de estilos.

  `[class*="_music_album_art_"]`                  Área da capa do álbum.

  `[class*="_music_album_blur_container_"]`       Contêiner associado ao fundo
                                                  desfocado da capa.

  `[class*="_music_album_animated_container_"]`   Contêiner da mídia animada da capa.

  `[class*="_music_album_animated_"]`             Mídia animada da capa.

  `[class*="_music_platform_icon_"]`              Ícone da plataforma de reprodução.

  `[class*="_player_content_"]`                   Área de conteúdo do player.

  `[class*="_music_infos_"]`                      Grupo de informações da música.

  `[class*="_music_info_mask_"]`                  Área que limita/mascara a exibição
                                                  dos textos.

  `[class*="_slot_"]`                             Contêiner usado na apresentação
                                                  animada das informações.

  `[class*="_player_features_"]`                  Área de recursos/rodapé.

  `[class*="_feature_"]`                          Contêiner de um recurso individual.

  `[class*="_music_time_values_"]`                Grupo dos tempos da música.

  `[class*="_music_progress_bar_"]`               Barra de progresso linear.

  `[class*="_music_progress_bar_fill_"]`          Preenchimento da barra de
                                                  progresso.

  `[class*="_music_progress_bar_circular_"]`      Componente de progresso circular.

  `[class*="_vinyl_"]`                            Elemento visual de disco de vinil.

  `[class*="_player_equalizer_"]`                 Elemento de equalizador.
  -----------------------------------------------------------------------------------

### Identificadores de texto e tempo

Use seletores de atributo para não depender dos identificadores
completos gerados:

  Seletor                          Conteúdo
  -------------------------------- -------------------
  `[id*="_music_title_"]`          Título da música.
  `[id*="_music_artist_"]`         Nome do artista.
  `[id*="_music_time_elapsed_"]`   Tempo decorrido.
  `[id*="_music_time_total_"]`     Duração total.

Exemplo:

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    font-size: 1.25rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    opacity: 0.8;
}
```

## 4. Classes modificadoras

Além das classes dos elementos, o player utiliza classes adicionais para
representar layouts, temas e estados. Elas podem aparecer junto da
classe principal no mesmo atributo `class`.

Para selecionar um modificador, use o mesmo padrão:

``` css
/* Player com modificador de layout completo */
main[class*="_music_player_"][class*="_full_"] {
    /* suas regras */
}

/* Player com tema transparente */
main[class*="_music_player_"][class*="_transparent_"] {
    /* suas regras */
}
```

Modificadores identificados na folha de estilos:

  -----------------------------------------------------------------------
  Modificador                         Uso observado / significado do nome
  ----------------------------------- -----------------------------------
  `_full_`                            Variante de layout completo.

  `_alternative_`                     Variante de layout alternativo.

  `_vertical_`                        Organização vertical.

  `_card_`                            Apresentação em formato de cartão.

  `_square_`                          Modificador de formato quadrado.

  `_transparent_`                     Variante transparente.

  `_light_`                           Variante de tema claro.

  `_vibrant_`                         Variante vibrante.

  `_dark_text_`                       Modificador relacionado a texto
                                      escuro.

  `_no_shadow_`                       Remove ou altera sombras em regras
                                      específicas.

  `_inverted_`                        Inverte a direção/ordem de
                                      elementos em regras específicas.

  `_centered_`                        Alinhamento central, observado nas
                                      informações e nos tempos.

  `_right_`                           Alinhamento à direita, observado
                                      nas informações e nos tempos.

  `_left_`                            Alinhamento à esquerda, observado
                                      nos tempos.

  `_show_`                            Classe de estado presente na
                                      estrutura HTML de referência.

  `_hidden_`                          Estado usado em regras relacionadas
                                      ao contêiner de fundo desfocado.

  `_playing_`                         Estado de reprodução usado pelo
                                      elemento de vinil.

  `_paused_`                          Estado de pausa presente na folha
                                      de estilos.

  `_not_roll_`                        Modificador que altera a
                                      animação/rotação do vinil.

  `_on_background_`                   Variante da barra de progresso
                                      posicionada sobre o fundo.

  `_with_pointer_`                    Variante da barra de progresso com
                                      indicador visual na extremidade.

  `_entering_` / `_exiting_`          Estados usados nas transições dos
                                      textos.

  `_old_` / `_new_`                   Estados usados na transição entre
                                      imagens/mídias.

  `_no_blur_`                         Modificador relacionado ao desfoque
                                      da capa de fundo.

  `_ultra_`                           Variante compacta identificada na
                                      folha de estilos.

  `_aspect_`                          Elemento auxiliar de proporção
                                      usado no layout de cartão.
  -----------------------------------------------------------------------

A presença de uma classe na folha de estilos não significa que o usuário
deva adicioná-la manualmente. Algumas são estados internos aplicados
pelo próprio player. Para personalização, normalmente basta selecionar o
estado quando ele estiver presente.

## 5. Variáveis CSS

A folha de estilos define as seguintes variáveis no contexto das raízes
do player:

  -----------------------------------------------------------------------
  Variável                            Finalidade
  ----------------------------------- -----------------------------------
  `--font-family`                     Família tipográfica do player.

  `--scale`                           Escala aplicada à variante
                                      compacta.

  `--background-color`                Cor de fundo principal, armazenada
                                      como componentes RGB separados por
                                      vírgula.

  `--background-pallete-2nd`          Cor secundária de fundo. O nome
                                      `pallete` é intencionalmente
                                      mantido como está no código.

  `--text-color`                      Cor principal do texto.

  `--text-pallete-2nd`                Cor secundária do texto. O nome
                                      `pallete` é intencionalmente
                                      mantido como está no código.

  `--accent-color`                    Cor de destaque.

  `--radius`                          Raio de borda usado pelo layout de
                                      cartão.
  -----------------------------------------------------------------------

Exemplo de personalização:

``` css
main[class*="_music_player_"] {
    --font-family: "Manrope", sans-serif;
    --background-color: 18, 18, 22;
    --background-pallete-2nd: 35, 35, 42;
    --text-color: 245, 245, 245;
    --text-pallete-2nd: 185, 185, 195;
    --accent-color: 90, 190, 255;
}
```

As variáveis de cor RGB devem manter o formato de componentes separados
por vírgula, pois a folha de estilos as utiliza em funções como `rgb()`
e `rgba()`.

O CSS também utiliza `--progress` para controlar o preenchimento da
barra. Essa variável aparece como parte do funcionamento do componente;
não a trate como uma opção de configuração pública sem confirmar a
implementação atual.

## 6. Exemplos práticos

### Arredondar a capa

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 14px;
    overflow: hidden;
}
```

### Alterar título e artista

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    color: #b8c4d0;
    font-size: 0.95rem;
}
```

### Personalizar a barra de progresso

``` css
main[class*="_music_player_"] [class*="_music_progress_bar_"] {
    border-radius: 999px;
}

main[class*="_music_player_"] [class*="_music_progress_bar_fill_"] {
    background: #58baff;
    border-radius: 999px;
}
```

### Aplicar regras apenas ao layout de cartão

``` css
main[class*="_music_player_"][class*="_card_"] {
    --radius: 16px;
}

main[class*="_music_player_"][class*="_card_"] [class*="_player_content_"] {
    padding: 16px;
}
```

## 7. Boas práticas e limitações

-   Prefira `[class*="..."]` e `[id*="..."]` para os nomes documentados.
    Não copie sufixos gerados do HTML inspecionado.
-   Combine o seletor do elemento com `main[class*="_music_player_"]` para
    limitar o alcance das regras.
-   Evite seletores genéricos como `[class*="_art_"]`, que podem atingir
    elementos não relacionados.
-   Evite sobrescrever propriedades estruturais como `display`,
    `position`, `overflow`, `transform` e `width` sem testar os
    diferentes layouts.
-   Use `!important` somente quando necessário: ele pode impedir que os
    estilos e estados do player funcionem como esperado.
-   Teste seu CSS com os formatos e estados que pretende utilizar,
    incluindo mudanças de música, textos longos, capas animadas e
    diferentes proporções de overlay.
-   O HTML é dinâmico. Elementos podem receber classes de estado ou ser
    apresentados de forma diferente dependendo da música e do layout.
-   A estrutura documentada representa a folha de estilos e o exemplo
    HTML fornecidos. Uma atualização do Ornidget pode adicionar, remover
    ou alterar elementos e modificadores.

------------------------------------------------------------------------

`<a id="en-us">`{=html}`</a>`{=html}

# English (United States)

## 1. Overview

Ornidget allows users to customize the Music Player appearance with an
external CSS stylesheet. Host your `.css` file at a publicly accessible
URL and enter that URL in the corresponding overlay setting.

This guide explains how to identify player elements and write custom CSS
without relying on internal identifiers generated during the project's
build process.

> **Important:** this document covers the visual structure found in the
> supplied HTML and CSS. It does not define URL parameters, interface
> options, or JavaScript behavior that are not documented here.

## 2. Selecting elements

HTML classes receive automatically generated suffixes during the build
process. These suffixes are not part of an element's conceptual name and
should be ignored when writing custom selectors.

Use attribute selectors to match the stable part of a name:

-   `[class*="_name_"]` searches for the text anywhere inside the
    `class` attribute.
-   `[id*="_name_"]` searches for the text anywhere inside the `id`
    attribute.

Example:

``` css
/* Recommended: does not depend on the generated suffix */
[class*="_music_album_art_"] {
    border-radius: 12px;
}

/* Also works for IDs */
[id*="_music_title_"] {
    color: #ffffff;
}
```

### Why use `*=` instead of `^=`?

The `[class^="_name_"]` selector only matches when the `class` attribute
starts with the specified text. A player element may have several
classes in the same attribute, and the class you want to target is not
always the first one.

For this reason, use `*=` for the classes and IDs documented here. To
limit a rule's scope, combine the element selector with the player root
selector:

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 12px;
}
```

`*=` performs a substring match, not an exact CSS class-token match.
Keep selector fragments specific, including their underscores, and scope
rules to the player root whenever possible.

## 3. Player structure

The reference HTML structure can be understood in this order:

``` text
Main player
├── Album art
│   ├── Album image
│   └── Animated media (when available)
└── Player content
    ├── Track information
    │   ├── Title
    │   └── Artist
    └── Features / footer
        ├── Track time values
        │   ├── Elapsed time
        │   └── Total duration
        └── Progress bar
            └── Progress fill
```

### Element reference

  -----------------------------------------------------------------------------------
  Stable selector                                 Purpose
  ----------------------------------------------- -----------------------------------
  `main[class*="_music_player_"]`                 Main player root.

  `[class*="_music_player_compact_"]`             Compact player root.

  `[class*="_music_player_surface_"]`             Auxiliary visual surface found in
                                                  the stylesheet.

  `[class*="_music_album_art_"]`                  Album art area.

  `[class*="_music_album_blur_container_"]`       Container associated with the
                                                  blurred album background.

  `[class*="_music_album_animated_container_"]`   Animated album media container.

  `[class*="_music_album_animated_"]`             Animated album media.

  `[class*="_music_platform_icon_"]`              Playback platform icon.

  `[class*="_player_content_"]`                   Player content area.

  `[class*="_music_infos_"]`                      Track information group.

  `[class*="_music_info_mask_"]`                  Area that clips/masks the
                                                  information text.

  `[class*="_slot_"]`                             Container used for animated
                                                  information display.

  `[class*="_player_features_"]`                  Features/footer area.

  `[class*="_feature_"]`                          Individual feature container.

  `[class*="_music_time_values_"]`                Track time values group.

  `[class*="_music_progress_bar_"]`               Linear progress bar.

  `[class*="_music_progress_bar_fill_"]`          Progress bar fill.

  `[class*="_music_progress_bar_circular_"]`      Circular progress component.

  `[class*="_vinyl_"]`                            Vinyl record visual element.

  `[class*="_player_equalizer_"]`                 Equalizer element.
  -----------------------------------------------------------------------------------

### Text and time identifiers

Use attribute selectors so you do not depend on the full generated
identifiers:

  Selector                         Content
  -------------------------------- -----------------
  `[id*="_music_title_"]`          Track title.
  `[id*="_music_artist_"]`         Artist name.
  `[id*="_music_time_elapsed_"]`   Elapsed time.
  `[id*="_music_time_total_"]`     Total duration.

Example:

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    font-size: 1.25rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    opacity: 0.8;
}
```

## 4. Modifier classes

In addition to element classes, the player uses extra classes for
layouts, themes, and states. They may appear alongside the main class in
the same `class` attribute.

To select a modifier, use the same pattern:

``` css
/* Player with the full layout modifier */
main[class*="_music_player_"][class*="_full_"] {
    /* your rules */
}

/* Player with the transparent theme */
main[class*="_music_player_"][class*="_transparent_"] {
    /* your rules */
}
```

Modifiers identified in the stylesheet:

  -----------------------------------------------------------------------
  Modifier                            Observed use / meaning of the name
  ----------------------------------- -----------------------------------
  `_full_`                            Full layout variant.

  `_alternative_`                     Alternative layout variant.

  `_vertical_`                        Vertical arrangement.

  `_card_`                            Card-style presentation.

  `_square_`                          Square-format modifier.

  `_transparent_`                     Transparent variant.

  `_light_`                           Light theme variant.

  `_vibrant_`                         Vibrant variant.

  `_dark_text_`                       Modifier related to dark text.

  `_no_shadow_`                       Removes or changes shadows in
                                      specific rules.

  `_inverted_`                        Reverses element direction/order in
                                      specific rules.

  `_centered_`                        Center alignment, observed on
                                      information and time groups.

  `_right_`                           Right alignment, observed on
                                      information and time groups.

  `_left_`                            Left alignment, observed on time
                                      values.

  `_show_`                            State class present in the
                                      reference HTML structure.

  `_hidden_`                          State used in rules related to the
                                      blurred background container.

  `_playing_`                         Playback state used by the vinyl
                                      element.

  `_paused_`                          Pause state present in the
                                      stylesheet.

  `_not_roll_`                        Modifier that changes the vinyl
                                      animation/rotation.

  `_on_background_`                   Progress bar variant positioned
                                      over the background.

  `_with_pointer_`                    Progress bar variant with a visual
                                      indicator at its end.

  `_entering_` / `_exiting_`          States used for text transitions.

  `_old_` / `_new_`                   States used when transitioning
                                      between images/media.

  `_no_blur_`                         Modifier related to the blurred
                                      album background.

  `_ultra_`                           Compact variant identified in the
                                      stylesheet.

  `_aspect_`                          Auxiliary aspect-ratio element used
                                      in the card layout.
  -----------------------------------------------------------------------

The presence of a class in the stylesheet does not mean users should add
it manually. Some classes are internal states applied by the player. For
customization, you will usually only need to target a state when it is
present.

## 5. CSS variables

The stylesheet defines the following variables in the player roots:

  -----------------------------------------------------------------------
  Variable                            Purpose
  ----------------------------------- -----------------------------------
  `--font-family`                     Player font family.

  `--scale`                           Scale applied to the compact
                                      variant.

  `--background-color`                Main background color, stored as
                                      comma-separated RGB components.

  `--background-pallete-2nd`          Secondary background color. The
                                      spelling `pallete` is intentionally
                                      preserved from the code.

  `--text-color`                      Main text color.

  `--text-pallete-2nd`                Secondary text color. The spelling
                                      `pallete` is intentionally
                                      preserved from the code.

  `--accent-color`                    Accent color.

  `--radius`                          Border radius used by the card
                                      layout.
  -----------------------------------------------------------------------

Customization example:

``` css
main[class*="_music_player_"] {
    --font-family: "Manrope", sans-serif;
    --background-color: 18, 18, 22;
    --background-pallete-2nd: 35, 35, 42;
    --text-color: 245, 245, 245;
    --text-pallete-2nd: 185, 185, 195;
    --accent-color: 90, 190, 255;
}
```

RGB color variables must keep the comma-separated component format
because the stylesheet uses them in functions such as `rgb()` and
`rgba()`.

The CSS also uses `--progress` to control the progress fill. This
variable is part of the component's behavior; do not treat it as a
public configuration option unless the current implementation confirms
that it is.

## 6. Practical examples

### Round the album art

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 14px;
    overflow: hidden;
}
```

### Change the title and artist

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    color: #b8c4d0;
    font-size: 0.95rem;
}
```

### Customize the progress bar

``` css
main[class*="_music_player_"] [class*="_music_progress_bar_"] {
    border-radius: 999px;
}

main[class*="_music_player_"] [class*="_music_progress_bar_fill_"] {
    background: #58baff;
    border-radius: 999px;
}
```

### Apply rules only to the card layout

``` css
main[class*="_music_player_"][class*="_card_"] {
    --radius: 16px;
}

main[class*="_music_player_"][class*="_card_"] [class*="_player_content_"] {
    padding: 16px;
}
```

## 7. Best practices and limitations

-   Prefer `[class*="..."]` and `[id*="..."]` for the documented names.
    Do not copy generated suffixes from inspected HTML.
-   Combine the element selector with `main[class*="_music_player_"]` to
    limit the scope of your rules.
-   Avoid generic selectors such as `[class*="_art_"]`, which may affect
    unrelated elements.
-   Avoid overriding structural properties such as `display`,
    `position`, `overflow`, `transform`, and `width` without testing
    different layouts.
-   Use `!important` only when necessary; it may prevent player styles
    and states from working as expected.
-   Test your CSS with the formats and states you intend to use,
    including track changes, long text, animated artwork, and different
    overlay aspect ratios.
-   The HTML is dynamic. Elements may receive state classes or be
    displayed differently depending on the track and layout.
-   This documentation reflects the supplied stylesheet and HTML
    example. An Ornidget update may add, remove, or change elements and
    modifiers.

------------------------------------------------------------------------

`<a id="es-es">`{=html}`</a>`{=html}

# Español (España)

## 1. Descripción general

Ornidget permite personalizar el aspecto del Music Player mediante una
hoja de estilos CSS externa. El usuario aloja su archivo `.css` en una
URL pública e introduce esa dirección en el ajuste correspondiente del
overlay.

Esta guía explica cómo identificar los elementos del reproductor y crear
reglas CSS propias sin depender de los identificadores internos
generados durante la compilación del proyecto.

> **Importante:** esta documentación describe la estructura visual
> observada en el HTML y el CSS facilitados. No define parámetros de
> URL, opciones de la interfaz ni comportamientos JavaScript que no
> estén documentados aquí.

## 2. Cómo seleccionar los elementos

Las clases HTML reciben sufijos generados automáticamente durante el
proceso de compilación. Estos sufijos no forman parte del nombre
conceptual del elemento y deben ignorarse al crear selectores
personalizados.

Utiliza selectores de atributo para localizar la parte estable del
nombre:

-   `[class*="_nombre_"]` busca ese fragmento en cualquier posición del
    atributo `class`.
-   `[id*="_nombre_"]` busca ese fragmento en cualquier posición del
    atributo `id`.

Ejemplo:

``` css
/* Recomendado: no depende del sufijo generado */
[class*="_music_album_art_"] {
    border-radius: 12px;
}

/* También funciona con identificadores */
[id*="_music_title_"] {
    color: #ffffff;
}
```

### ¿Por qué usar `*=` en lugar de `^=`?

El selector `[class^="_nombre_"]` solo coincide cuando el atributo
`class` empieza exactamente por el texto indicado. Un elemento del
reproductor puede tener varias clases en el mismo atributo y la clase
que queremos seleccionar no siempre es la primera.

Por eso, utiliza `*=` para las clases e identificadores documentados
aquí. Para limitar el alcance de una regla, combina el selector del
elemento con el selector de la raíz del reproductor:

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 12px;
}
```

`*=` busca una cadena de texto dentro del atributo, no una clase CSS
aislada. Mantén los fragmentos específicos, incluidos los guiones bajos,
y limita las reglas a la raíz del reproductor siempre que sea posible.

## 3. Estructura del reproductor

La estructura HTML de referencia se puede entender en este orden:

``` text
Reproductor principal
├── Portada del álbum
│   ├── Imagen de la portada
│   └── Contenido multimedia animado (si está disponible)
└── Contenido del reproductor
    ├── Información de la canción
    │   ├── Título
    │   └── Artista
    └── Funciones / pie
        ├── Tiempos de la canción
        │   ├── Tiempo transcurrido
        │   └── Duración total
        └── Barra de progreso
            └── Relleno del progreso
```

### Referencia de elementos

  -----------------------------------------------------------------------------------
  Selector estable                                Función
  ----------------------------------------------- -----------------------------------
  `main[class*="_music_player_"]`                 Raíz del reproductor principal.

  `[class*="_music_player_compact_"]`             Raíz de la variante compacta.

  `[class*="_music_player_surface_"]`             Superficie visual auxiliar presente
                                                  en la hoja de estilos.

  `[class*="_music_album_art_"]`                  Área de la portada del álbum.

  `[class*="_music_album_blur_container_"]`       Contenedor asociado al fondo
                                                  desenfocado de la portada.

  `[class*="_music_album_animated_container_"]`   Contenedor del contenido multimedia
                                                  animado de la portada.

  `[class*="_music_album_animated_"]`             Contenido multimedia animado de la
                                                  portada.

  `[class*="_music_platform_icon_"]`              Icono de la plataforma de
                                                  reproducción.

  `[class*="_player_content_"]`                   Área de contenido del reproductor.

  `[class*="_music_infos_"]`                      Grupo de información de la canción.

  `[class*="_music_info_mask_"]`                  Área que limita/enmascara la
                                                  visualización del texto.

  `[class*="_slot_"]`                             Contenedor utilizado para la
                                                  presentación animada de la
                                                  información.

  `[class*="_player_features_"]`                  Área de funciones/pie.

  `[class*="_feature_"]`                          Contenedor de una función
                                                  individual.

  `[class*="_music_time_values_"]`                Grupo de tiempos de la canción.

  `[class*="_music_progress_bar_"]`               Barra de progreso lineal.

  `[class*="_music_progress_bar_fill_"]`          Relleno de la barra de progreso.

  `[class*="_music_progress_bar_circular_"]`      Componente de progreso circular.

  `[class*="_vinyl_"]`                            Elemento visual de disco de vinilo.

  `[class*="_player_equalizer_"]`                 Elemento del ecualizador.
  -----------------------------------------------------------------------------------

### Identificadores de texto y tiempo

Utiliza selectores de atributo para no depender de los identificadores
completos generados:

  Selector                         Contenido
  -------------------------------- -----------------------
  `[id*="_music_title_"]`          Título de la canción.
  `[id*="_music_artist_"]`         Nombre del artista.
  `[id*="_music_time_elapsed_"]`   Tiempo transcurrido.
  `[id*="_music_time_total_"]`     Duración total.

Ejemplo:

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    font-size: 1.25rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    opacity: 0.8;
}
```

## 4. Clases modificadoras

Además de las clases de los elementos, el reproductor utiliza clases
adicionales para representar diseños, temas y estados. Pueden aparecer
junto a la clase principal en el mismo atributo `class`.

Para seleccionar un modificador, utiliza el mismo patrón:

``` css
/* Reproductor con el modificador de diseño completo */
main[class*="_music_player_"][class*="_full_"] {
    /* tus reglas */
}

/* Reproductor con el tema transparente */
main[class*="_music_player_"][class*="_transparent_"] {
    /* tus reglas */
}
```

Modificadores identificados en la hoja de estilos:

  -----------------------------------------------------------------------
  Modificador                         Uso observado / significado del
                                      nombre
  ----------------------------------- -----------------------------------
  `_full_`                            Variante de diseño completo.

  `_alternative_`                     Variante de diseño alternativo.

  `_vertical_`                        Disposición vertical.

  `_card_`                            Presentación en formato de tarjeta.

  `_square_`                          Modificador de formato cuadrado.

  `_transparent_`                     Variante transparente.

  `_light_`                           Variante de tema claro.

  `_vibrant_`                         Variante vibrante.

  `_dark_text_`                       Modificador relacionado con texto
                                      oscuro.

  `_no_shadow_`                       Elimina o modifica sombras en
                                      reglas concretas.

  `_inverted_`                        Invierte la dirección/el orden de
                                      elementos en reglas concretas.

  `_centered_`                        Alineación centrada, observada en
                                      los grupos de información y
                                      tiempos.

  `_right_`                           Alineación a la derecha, observada
                                      en los grupos de información y
                                      tiempos.

  `_left_`                            Alineación a la izquierda,
                                      observada en los tiempos.

  `_show_`                            Clase de estado presente en la
                                      estructura HTML de referencia.

  `_hidden_`                          Estado utilizado en reglas
                                      relacionadas con el contenedor del
                                      fondo desenfocado.

  `_playing_`                         Estado de reproducción utilizado
                                      por el elemento de vinilo.

  `_paused_`                          Estado de pausa presente en la hoja
                                      de estilos.

  `_not_roll_`                        Modificador que cambia la
                                      animación/rotación del vinilo.

  `_on_background_`                   Variante de la barra de progreso
                                      situada sobre el fondo.

  `_with_pointer_`                    Variante de la barra de progreso
                                      con un indicador visual en el
                                      extremo.

  `_entering_` / `_exiting_`          Estados utilizados en las
                                      transiciones del texto.

  `_old_` / `_new_`                   Estados utilizados en la transición
                                      entre imágenes/contenidos
                                      multimedia.

  `_no_blur_`                         Modificador relacionado con el
                                      desenfoque del fondo de la portada.

  `_ultra_`                           Variante compacta identificada en
                                      la hoja de estilos.

  `_aspect_`                          Elemento auxiliar de proporción
                                      utilizado en el diseño de tarjeta.
  -----------------------------------------------------------------------

Que una clase aparezca en la hoja de estilos no significa que el usuario
deba añadirla manualmente. Algunas son estados internos aplicados por el
propio reproductor. Para personalizarlo, normalmente basta con
seleccionar el estado cuando esté presente.

## 5. Variables CSS

La hoja de estilos define las siguientes variables en las raíces del
reproductor:

  -----------------------------------------------------------------------
  Variable                            Finalidad
  ----------------------------------- -----------------------------------
  `--font-family`                     Familia tipográfica del
                                      reproductor.

  `--scale`                           Escala aplicada a la variante
                                      compacta.

  `--background-color`                Color de fondo principal,
                                      almacenado como componentes RGB
                                      separados por comas.

  `--background-pallete-2nd`          Color secundario de fondo. Se
                                      conserva la grafía `pallete` tal
                                      como aparece en el código.

  `--text-color`                      Color principal del texto.

  `--text-pallete-2nd`                Color secundario del texto. Se
                                      conserva la grafía `pallete` tal
                                      como aparece en el código.

  `--accent-color`                    Color de acento.

  `--radius`                          Radio del borde utilizado por el
                                      diseño de tarjeta.
  -----------------------------------------------------------------------

Ejemplo de personalización:

``` css
main[class*="_music_player_"] {
    --font-family: "Manrope", sans-serif;
    --background-color: 18, 18, 22;
    --background-pallete-2nd: 35, 35, 42;
    --text-color: 245, 245, 245;
    --text-pallete-2nd: 185, 185, 195;
    --accent-color: 90, 190, 255;
}
```

Las variables de color RGB deben mantener el formato de componentes
separados por comas, ya que la hoja de estilos las utiliza en funciones
como `rgb()` y `rgba()`.

El CSS también utiliza `--progress` para controlar el relleno de la
barra de progreso. Esta variable forma parte del funcionamiento del
componente; no la consideres una opción de configuración pública sin
confirmar la implementación actual.

## 6. Ejemplos prácticos

### Redondear la portada

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 14px;
    overflow: hidden;
}
```

### Cambiar el título y el artista

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    color: #b8c4d0;
    font-size: 0.95rem;
}
```

### Personalizar la barra de progreso

``` css
main[class*="_music_player_"] [class*="_music_progress_bar_"] {
    border-radius: 999px;
}

main[class*="_music_player_"] [class*="_music_progress_bar_fill_"] {
    background: #58baff;
    border-radius: 999px;
}
```

### Aplicar reglas solo al diseño de tarjeta

``` css
main[class*="_music_player_"][class*="_card_"] {
    --radius: 16px;
}

main[class*="_music_player_"][class*="_card_"] [class*="_player_content_"] {
    padding: 16px;
}
```

## 7. Buenas prácticas y limitaciones

-   Prioriza `[class*="..."]` y `[id*="..."]` para los nombres
    documentados. No copies los sufijos generados del HTML
    inspeccionado.
-   Combina el selector del elemento con `main[class*="_music_player_"]`
    para limitar el alcance de tus reglas.
-   Evita selectores genéricos como `[class*="_art_"]`, que podrían
    afectar a elementos no relacionados.
-   Evita sobrescribir propiedades estructurales como `display`,
    `position`, `overflow`, `transform` y `width` sin probar los
    distintos diseños.
-   Utiliza `!important` solo cuando sea necesario: puede impedir que
    los estilos y estados del reproductor funcionen como se espera.
-   Prueba tu CSS con los formatos y estados que quieras utilizar,
    incluidos los cambios de canción, los textos largos, las portadas
    animadas y las distintas proporciones del overlay.
-   El HTML es dinámico. Los elementos pueden recibir clases de estado o
    mostrarse de forma diferente según la canción y el diseño.
-   Esta documentación refleja la hoja de estilos y el ejemplo HTML
    facilitados. Una actualización de Ornidget puede añadir, eliminar o
    modificar elementos y modificadores.

------------------------------------------------------------------------

`<a id="ja-jp">`{=html}`</a>`{=html}

# 日本語 (日本)

## 1. 概要

Ornidget では、外部 CSS スタイルシートを使って Music Player
の見た目をカスタマイズできます。`.css` ファイルを公開 URL
でホストし、その URL をオーバーレイの該当設定に入力してください。

このガイドでは、プロジェクトのビルド時に自動生成される内部識別子に依存せず、プレーヤーの要素を特定して独自の
CSS ルールを作成する方法を説明します。

> **重要:** このドキュメントは、提供された HTML と CSS
> で確認できる表示構造を対象としています。ここに記載されていない URL
> パラメーター、UI オプション、JavaScript の動作は定義していません。

## 2. 要素の選択方法

HTML
のクラス名には、ビルド処理によって自動生成された接尾辞が付与されます。この接尾辞は要素の本来の名前ではないため、カスタムセレクターを作成するときは無視してください。

名前の安定した部分を指定するには属性セレクターを使用します。

-   `[class*="_name_"]` は `class`
    属性内のどこかに指定した文字列が含まれる要素を選択します。
-   `[id*="_name_"]` は `id`
    属性内のどこかに指定した文字列が含まれる要素を選択します。

例:

``` css
/* 推奨: 自動生成された接尾辞に依存しません */
[class*="_music_album_art_"] {
    border-radius: 12px;
}

/* ID にも使用できます */
[id*="_music_title_"] {
    color: #ffffff;
}
```

### `^=` ではなく `*=` を使う理由

`[class^="_name_"]` は、`class`
属性が指定した文字列で始まる場合にのみ一致します。プレーヤーの要素には同じ属性内に複数のクラスが含まれることがあり、対象のクラスが必ず先頭にあるとは限りません。

そのため、このドキュメントで紹介するクラスと ID には `*=`
を使用してください。ルールの適用範囲を限定するには、要素のセレクターとプレーヤーのルートセレクターを組み合わせます。

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 12px;
}
```

`*=` は属性内の文字列を検索するもので、CSS
クラスのトークンを完全一致で検索するものではありません。アンダースコアを含む具体的な文字列を使い、可能な限りプレーヤーのルート内に適用範囲を限定してください。

## 3. プレーヤーの構造

基準となる HTML 構造は、次の順序で構成されています。

``` text
メインプレーヤー
├── アルバムアート
│   ├── アルバム画像
│   └── アニメーションメディア（利用可能な場合）
└── プレーヤーコンテンツ
    ├── 楽曲情報
    │   ├── タイトル
    │   └── アーティスト
    └── 機能 / フッター
        ├── 再生時間
        │   ├── 経過時間
        │   └── 総再生時間
        └── プログレスバー
            └── 進捗部分
```

### 要素一覧

  ------------------------------------------------------------------------------------------------
  安定したセレクター                              役割
  ----------------------------------------------- ------------------------------------------------
  `main[class*="_music_player_"]`                 メインプレーヤーのルート。

  `[class*="_music_player_compact_"]`             コンパクト版プレーヤーのルート。

  `[class*="_music_player_surface_"]`             スタイルシート内にある補助的な表示サーフェス。

  `[class*="_music_album_art_"]`                  アルバムアート領域。

  `[class*="_music_album_blur_container_"]`       アルバム画像のぼかし背景に関連するコンテナ。

  `[class*="_music_album_animated_container_"]`   アルバムのアニメーションメディア用コンテナ。

  `[class*="_music_album_animated_"]`             アルバムのアニメーションメディア。

  `[class*="_music_platform_icon_"]`              再生プラットフォームのアイコン。

  `[class*="_player_content_"]`                   プレーヤーのコンテンツ領域。

  `[class*="_music_infos_"]`                      楽曲情報のグループ。

  `[class*="_music_info_mask_"]`                  情報テキストの表示範囲を制限する領域。

  `[class*="_slot_"]`                             情報のアニメーション表示に使われるコンテナ。

  `[class*="_player_features_"]`                  機能 / フッター領域。

  `[class*="_feature_"]`                          個別機能のコンテナ。

  `[class*="_music_time_values_"]`                楽曲時間のグループ。

  `[class*="_music_progress_bar_"]`               横型プログレスバー。

  `[class*="_music_progress_bar_fill_"]`          プログレスバーの進捗部分。

  `[class*="_music_progress_bar_circular_"]`      円形プログレスコンポーネント。

  `[class*="_vinyl_"]`                            レコード盤の視覚要素。

  `[class*="_player_equalizer_"]`                 イコライザー要素。
  ------------------------------------------------------------------------------------------------

### テキストと時間の ID

自動生成された ID 全体に依存しないよう、属性セレクターを使用します。

  セレクター                       内容
  -------------------------------- ------------------
  `[id*="_music_title_"]`          楽曲タイトル。
  `[id*="_music_artist_"]`         アーティスト名。
  `[id*="_music_time_elapsed_"]`   経過時間。
  `[id*="_music_time_total_"]`     総再生時間。

例:

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    font-size: 1.25rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    opacity: 0.8;
}
```

## 4. 修飾クラス

要素のクラスに加えて、プレーヤーはレイアウト、テーマ、状態を表す追加クラスを使用します。これらは同じ
`class` 属性内でメインクラスと一緒に指定される場合があります。

修飾クラスを選択する場合も、同じパターンを使用します。

``` css
/* フルレイアウトの修飾クラスを持つプレーヤー */
main[class*="_music_player_"][class*="_full_"] {
    /* カスタムルール */
}

/* 透明テーマのプレーヤー */
main[class*="_music_player_"][class*="_transparent_"] {
    /* カスタムルール */
}
```

スタイルシートで確認できた修飾クラス:

  ------------------------------------------------------------------------------------------
  修飾クラス                          確認できる用途 / 名前の意味
  ----------------------------------- ------------------------------------------------------
  `_full_`                            フルレイアウト版。

  `_alternative_`                     代替レイアウト版。

  `_vertical_`                        縦方向の配置。

  `_card_`                            カード形式の表示。

  `_square_`                          正方形形式の修飾。

  `_transparent_`                     透明表示版。

  `_light_`                           ライトテーマ版。

  `_vibrant_`                         ビビッド表示版。

  `_dark_text_`                       暗い文字色に関連する修飾。

  `_no_shadow_`                       特定のルールで影を削除または変更。

  `_inverted_`                        特定のルールで要素の方向 / 順序を反転。

  `_centered_`                        情報と時間のグループで確認できる中央揃え。

  `_right_`                           情報と時間のグループで確認できる右揃え。

  `_left_`                            時間表示で確認できる左揃え。

  `_show_`                            参考 HTML 構造に含まれる状態クラス。

  `_hidden_`                          ぼかし背景コンテナに関連するルールで使用される状態。

  `_playing_`                         レコード盤要素で使用される再生状態。

  `_paused_`                          スタイルシート内にある一時停止状態。

  `_not_roll_`                        レコード盤のアニメーション / 回転を変更する修飾。

  `_on_background_`                   背景上に配置されるプログレスバー版。

  `_with_pointer_`                    端に視覚的なインジケーターを持つプログレスバー版。

  `_entering_` / `_exiting_`          テキストの切り替えアニメーションで使用される状態。

  `_old_` / `_new_`                   画像 / メディアの切り替えで使用される状態。

  `_no_blur_`                         アルバム背景のぼかしに関連する修飾。

  `_ultra_`                           スタイルシートで確認できるコンパクト版。

  `_aspect_`                          カードレイアウトで使用される補助的な比率要素。
  ------------------------------------------------------------------------------------------

スタイルシートにクラスが存在するからといって、ユーザーが手動で追加する必要があるわけではありません。一部はプレーヤーが内部状態として適用します。カスタマイズでは、その状態が存在するときにセレクターで指定するだけで十分な場合がほとんどです。

## 5. CSS 変数

スタイルシートでは、プレーヤーのルートに次の変数が定義されています。

  ----------------------------------------------------------------------------
  変数                                用途
  ----------------------------------- ----------------------------------------
  `--font-family`                     プレーヤーのフォントファミリー。

  `--scale`                           コンパクト版に適用される拡大縮小率。

  `--background-color`                メイン背景色。カンマ区切りの RGB
                                      成分として保存されます。

  `--background-pallete-2nd`          セカンダリ背景色。`pallete`
                                      の綴りはコードのまま維持しています。

  `--text-color`                      メイン文字色。

  `--text-pallete-2nd`                セカンダリ文字色。`pallete`
                                      の綴りはコードのまま維持しています。

  `--accent-color`                    アクセントカラー。

  `--radius`                          カードレイアウトで使用される角丸半径。
  ----------------------------------------------------------------------------

カスタマイズ例:

``` css
main[class*="_music_player_"] {
    --font-family: "Manrope", sans-serif;
    --background-color: 18, 18, 22;
    --background-pallete-2nd: 35, 35, 42;
    --text-color: 245, 245, 245;
    --text-pallete-2nd: 185, 185, 195;
    --accent-color: 90, 190, 255;
}
```

RGB カラー変数は、スタイルシート内で `rgb()` や `rgba()`
などに使用されるため、カンマ区切りの成分形式を維持してください。

CSS はプログレスバーの進捗部分を制御するために `--progress`
も使用します。この変数はコンポーネントの動作の一部です。現在の実装で確認できない限り、公開された設定項目として扱わないでください。

## 6. 実用例

### アルバムアートの角を丸くする

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 14px;
    overflow: hidden;
}
```

### タイトルとアーティストを変更する

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    color: #b8c4d0;
    font-size: 0.95rem;
}
```

### プログレスバーをカスタマイズする

``` css
main[class*="_music_player_"] [class*="_music_progress_bar_"] {
    border-radius: 999px;
}

main[class*="_music_player_"] [class*="_music_progress_bar_fill_"] {
    background: #58baff;
    border-radius: 999px;
}
```

### カードレイアウトだけにルールを適用する

``` css
main[class*="_music_player_"][class*="_card_"] {
    --radius: 16px;
}

main[class*="_music_player_"][class*="_card_"] [class*="_player_content_"] {
    padding: 16px;
}
```

## 7. ベストプラクティスと制限事項

-   ドキュメントに記載された名前には `[class*="..."]` と `[id*="..."]`
    を使用してください。調査した HTML
    から自動生成された接尾辞をコピーしないでください。
-   要素のセレクターと `main[class*="_music_player_"]`
    を組み合わせ、ルールの適用範囲を限定してください。
-   `[class*="_art_"]`
    のような汎用的なセレクターは、無関係な要素にも適用される可能性があるため避けてください。
-   `display`、`position`、`overflow`、`transform`、`width`
    などの構造に関わるプロパティを上書きする場合は、複数のレイアウトでテストしてください。
-   `!important`
    は必要な場合に限って使用してください。プレーヤーのスタイルや状態が期待どおりに動作しなくなる可能性があります。
-   曲の切り替え、長いテキスト、アニメーション付きアートワーク、異なるオーバーレイ比率など、使用する形式と状態で
    CSS をテストしてください。
-   HTML
    は動的です。曲やレイアウトに応じて、要素に状態クラスが追加されたり、表示方法が変わったりする場合があります。
-   このドキュメントは提供されたスタイルシートと HTML
    例に基づいています。Ornidget
    の更新によって要素や修飾クラスが追加、削除、変更される場合があります。

------------------------------------------------------------------------

`<a id="ko-kr">`{=html}`</a>`{=html}

# 한국어 (대한민국)

## 1. 개요

Ornidget은 외부 CSS 스타일시트를 사용해 Music Player의 모양을 사용자
지정할 수 있습니다. `.css` 파일을 공개 URL에서 호스팅한 다음 오버레이의
해당 설정에 URL을 입력하면 됩니다.

이 가이드는 프로젝트 빌드 과정에서 자동 생성되는 내부 식별자에 의존하지
않고 플레이어 요소를 식별하고 사용자 지정 CSS 규칙을 작성하는 방법을
설명합니다.

> **중요:** 이 문서는 제공된 HTML 및 CSS에서 확인된 시각적 구조를
> 다룹니다. 여기에 설명되지 않은 URL 매개변수, 인터페이스 옵션 또는
> JavaScript 동작을 정의하지는 않습니다.

## 2. 요소 선택 방법

HTML 클래스에는 빌드 과정에서 자동 생성된 접미사가 붙습니다. 이 접미사는
요소의 개념적인 이름에 포함되지 않으므로 사용자 지정 선택자를 작성할 때
무시해야 합니다.

이름의 안정적인 부분을 찾으려면 속성 선택자를 사용하세요.

-   `[class*="_name_"]`은 `class` 속성의 어느 위치에든 지정한 문자열이
    포함된 요소를 찾습니다.
-   `[id*="_name_"]`은 `id` 속성의 어느 위치에든 지정한 문자열이 포함된
    요소를 찾습니다.

예시:

``` css
/* 권장: 자동 생성 접미사에 의존하지 않습니다 */
[class*="_music_album_art_"] {
    border-radius: 12px;
}

/* ID에도 사용할 수 있습니다 */
[id*="_music_title_"] {
    color: #ffffff;
}
```

### `^=` 대신 `*=`를 사용하는 이유

`[class^="_name_"]` 선택자는 `class` 속성이 지정한 문자열로 시작할 때만
일치합니다. 플레이어 요소에는 하나의 속성 안에 여러 클래스가 들어갈 수
있으며, 선택하려는 클래스가 항상 첫 번째에 오는 것은 아닙니다.

따라서 이 문서에 소개된 클래스와 ID에는 `*=`를 사용하세요. 규칙의 적용
범위를 제한하려면 요소 선택자와 플레이어 루트 선택자를 함께 사용하면
됩니다.

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 12px;
}
```

`*=`는 속성 안에서 문자열 일부를 검색하며, CSS 클래스 토큰을 정확히
일치시키는 방식은 아닙니다. 밑줄을 포함한 구체적인 문자열을 사용하고
가능한 한 플레이어 루트 안으로 규칙의 범위를 제한하세요.

## 3. 플레이어 구조

기준 HTML 구조는 다음 순서로 이해할 수 있습니다.

``` text
메인 플레이어
├── 앨범 아트
│   ├── 앨범 이미지
│   └── 애니메이션 미디어 (사용 가능한 경우)
└── 플레이어 콘텐츠
    ├── 음악 정보
    │   ├── 제목
    │   └── 아티스트
    └── 기능 / 푸터
        ├── 재생 시간
        │   ├── 경과 시간
        │   └── 전체 재생 시간
        └── 진행률 바
            └── 진행률 채움 영역
```

### 요소 참조표

  -----------------------------------------------------------------------------------
  안정적인 선택자                                 기능
  ----------------------------------------------- -----------------------------------
  `main[class*="_music_player_"]`                 메인 플레이어 루트.

  `[class*="_music_player_compact_"]`             컴팩트 플레이어 루트.

  `[class*="_music_player_surface_"]`             스타일시트에 있는 보조 시각 표면.

  `[class*="_music_album_art_"]`                  앨범 아트 영역.

  `[class*="_music_album_blur_container_"]`       흐릿한 앨범 배경과 관련된 컨테이너.

  `[class*="_music_album_animated_container_"]`   앨범 애니메이션 미디어 컨테이너.

  `[class*="_music_album_animated_"]`             앨범 애니메이션 미디어.

  `[class*="_music_platform_icon_"]`              재생 플랫폼 아이콘.

  `[class*="_player_content_"]`                   플레이어 콘텐츠 영역.

  `[class*="_music_infos_"]`                      음악 정보 그룹.

  `[class*="_music_info_mask_"]`                  정보 텍스트 표시 영역을 제한하는
                                                  부분.

  `[class*="_slot_"]`                             정보 애니메이션 표시용 컨테이너.

  `[class*="_player_features_"]`                  기능 / 푸터 영역.

  `[class*="_feature_"]`                          개별 기능 컨테이너.

  `[class*="_music_time_values_"]`                음악 시간 그룹.

  `[class*="_music_progress_bar_"]`               선형 진행률 바.

  `[class*="_music_progress_bar_fill_"]`          진행률 바의 채움 영역.

  `[class*="_music_progress_bar_circular_"]`      원형 진행률 컴포넌트.

  `[class*="_vinyl_"]`                            바이닐 레코드 시각 요소.

  `[class*="_player_equalizer_"]`                 이퀄라이저 요소.
  -----------------------------------------------------------------------------------

### 텍스트 및 시간 ID

자동 생성된 전체 ID에 의존하지 않도록 속성 선택자를 사용하세요.

  선택자                           내용
  -------------------------------- -----------------
  `[id*="_music_title_"]`          음악 제목.
  `[id*="_music_artist_"]`         아티스트 이름.
  `[id*="_music_time_elapsed_"]`   경과 시간.
  `[id*="_music_time_total_"]`     전체 재생 시간.

예시:

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    font-size: 1.25rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    opacity: 0.8;
}
```

## 4. 수정자 클래스

요소 클래스 외에도 플레이어는 레이아웃, 테마 및 상태를 나타내는 추가
클래스를 사용합니다. 이러한 클래스는 동일한 `class` 속성에서 기본
클래스와 함께 나타날 수 있습니다.

수정자 클래스를 선택할 때도 같은 패턴을 사용하세요.

``` css
/* 전체 레이아웃 수정자가 있는 플레이어 */
main[class*="_music_player_"][class*="_full_"] {
    /* 사용자 지정 규칙 */
}

/* 투명 테마가 적용된 플레이어 */
main[class*="_music_player_"][class*="_transparent_"] {
    /* 사용자 지정 규칙 */
}
```

스타일시트에서 확인된 수정자:

  수정자                       확인된 용도 / 이름의 의미
  ---------------------------- ---------------------------------------------------
  `_full_`                     전체 레이아웃 변형.
  `_alternative_`              대체 레이아웃 변형.
  `_vertical_`                 세로 배치.
  `_card_`                     카드 형태 표시.
  `_square_`                   정사각형 형식 수정자.
  `_transparent_`              투명 변형.
  `_light_`                    라이트 테마 변형.
  `_vibrant_`                  선명한 색상 변형.
  `_dark_text_`                어두운 텍스트와 관련된 수정자.
  `_no_shadow_`                특정 규칙에서 그림자를 제거하거나 변경.
  `_inverted_`                 특정 규칙에서 요소의 방향 / 순서를 반전.
  `_centered_`                 정보 및 시간 그룹에서 확인된 가운데 정렬.
  `_right_`                    정보 및 시간 그룹에서 확인된 오른쪽 정렬.
  `_left_`                     시간 표시에서 확인된 왼쪽 정렬.
  `_show_`                     참조 HTML 구조에 포함된 상태 클래스.
  `_hidden_`                   흐릿한 배경 컨테이너 관련 규칙에서 사용되는 상태.
  `_playing_`                  바이닐 요소에서 사용하는 재생 상태.
  `_paused_`                   스타일시트에 존재하는 일시 정지 상태.
  `_not_roll_`                 바이닐 애니메이션 / 회전을 변경하는 수정자.
  `_on_background_`            배경 위에 배치되는 진행률 바 변형.
  `_with_pointer_`             끝부분에 시각적 표시기가 있는 진행률 바 변형.
  `_entering_` / `_exiting_`   텍스트 전환에 사용되는 상태.
  `_old_` / `_new_`            이미지 / 미디어 전환에 사용되는 상태.
  `_no_blur_`                  앨범 배경 흐림 효과와 관련된 수정자.
  `_ultra_`                    스타일시트에서 확인된 컴팩트 변형.
  `_aspect_`                   카드 레이아웃에서 사용하는 보조 비율 요소.

스타일시트에 클래스가 있다고 해서 사용자가 직접 추가해야 한다는 뜻은
아닙니다. 일부 클래스는 플레이어가 내부 상태로 적용합니다. 사용자 지정
시에는 해당 상태가 존재할 때 선택자로 지정하는 것만으로 충분한 경우가
많습니다.

## 5. CSS 변수

스타일시트는 플레이어 루트에 다음 변수를 정의합니다.

  -----------------------------------------------------------------------
  변수                                용도
  ----------------------------------- -----------------------------------
  `--font-family`                     플레이어 글꼴 패밀리.

  `--scale`                           컴팩트 변형에 적용되는 배율.

  `--background-color`                기본 배경색. 쉼표로 구분된 RGB 구성
                                      요소로 저장됩니다.

  `--background-pallete-2nd`          보조 배경색. `pallete` 표기는
                                      코드에 있는 그대로 유지합니다.

  `--text-color`                      기본 텍스트 색상.

  `--text-pallete-2nd`                보조 텍스트 색상. `pallete` 표기는
                                      코드에 있는 그대로 유지합니다.

  `--accent-color`                    강조 색상.

  `--radius`                          카드 레이아웃에 사용되는 테두리
                                      반경.
  -----------------------------------------------------------------------

사용자 지정 예시:

``` css
main[class*="_music_player_"] {
    --font-family: "Manrope", sans-serif;
    --background-color: 18, 18, 22;
    --background-pallete-2nd: 35, 35, 42;
    --text-color: 245, 245, 245;
    --text-pallete-2nd: 185, 185, 195;
    --accent-color: 90, 190, 255;
}
```

RGB 색상 변수는 스타일시트에서 `rgb()` 및 `rgba()`와 같은 함수에
사용되므로 쉼표로 구분된 구성 요소 형식을 유지해야 합니다.

CSS는 진행률 바의 채움 영역을 제어하기 위해 `--progress`도 사용합니다.
이 변수는 컴포넌트 동작의 일부이므로 현재 구현에서 확인되지 않는 한 공개
설정 옵션으로 취급하지 마세요.

## 6. 실용적인 예시

### 앨범 아트 모서리 둥글게 만들기

``` css
main[class*="_music_player_"] [class*="_music_album_art_"] {
    border-radius: 14px;
    overflow: hidden;
}
```

### 제목과 아티스트 변경

``` css
main[class*="_music_player_"] [id*="_music_title_"] {
    color: #ffffff;
    font-size: 1.2rem;
    font-weight: 700;
}

main[class*="_music_player_"] [id*="_music_artist_"] {
    color: #b8c4d0;
    font-size: 0.95rem;
}
```

### 진행률 바 사용자 지정

``` css
main[class*="_music_player_"] [class*="_music_progress_bar_"] {
    border-radius: 999px;
}

main[class*="_music_player_"] [class*="_music_progress_bar_fill_"] {
    background: #58baff;
    border-radius: 999px;
}
```

### 카드 레이아웃에만 규칙 적용

``` css
main[class*="_music_player_"][class*="_card_"] {
    --radius: 16px;
}

main[class*="_music_player_"][class*="_card_"] [class*="_player_content_"] {
    padding: 16px;
}
```

## 7. 권장 사항 및 제한 사항

-   문서에 기재된 이름에는 `[class*="..."]` 및 `[id*="..."]`를
    사용하세요. 검사한 HTML에서 자동 생성 접미사를 복사하지 마세요.
-   요소 선택자와 `main[class*="_music_player_"]`를 조합해 규칙의 적용
    범위를 제한하세요.
-   `[class*="_art_"]`와 같은 일반적인 선택자는 관련 없는 요소에도
    적용될 수 있으므로 피하세요.
-   `display`, `position`, `overflow`, `transform`, `width`와 같은
    구조적 속성을 덮어쓸 때는 여러 레이아웃에서 테스트하세요.
-   `!important`는 꼭 필요한 경우에만 사용하세요. 플레이어 스타일과
    상태가 예상대로 작동하지 않을 수 있습니다.
-   트랙 변경, 긴 텍스트, 애니메이션 아트워크, 다양한 오버레이 비율 등
    실제로 사용할 형식과 상태에서 CSS를 테스트하세요.
-   HTML은 동적입니다. 트랙과 레이아웃에 따라 요소에 상태 클래스가
    추가되거나 표시 방식이 달라질 수 있습니다.
-   이 문서는 제공된 스타일시트와 HTML 예시를 기준으로 작성되었습니다.
    Ornidget 업데이트에 따라 요소와 수정자 클래스가 추가, 삭제 또는
    변경될 수 있습니다.
