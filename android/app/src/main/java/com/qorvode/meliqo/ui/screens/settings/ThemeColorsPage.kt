package com.qorvode.meliqo.ui.screens.settings

import android.appwidget.AppWidgetManager
import android.content.Intent
import android.os.Build
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.qorvode.meliqo.R
import com.qorvode.meliqo.data.prefs.AppSettings
import com.qorvode.meliqo.data.prefs.asItComes
import com.qorvode.meliqo.data.prefs.ArtworkChange
import com.qorvode.meliqo.data.prefs.ArtworkSwatch
import com.qorvode.meliqo.data.prefs.ColorSource
import com.qorvode.meliqo.data.prefs.ContrastLevel
import com.qorvode.meliqo.data.prefs.GlassKind
import com.qorvode.meliqo.data.prefs.GlassLook
import com.qorvode.meliqo.data.prefs.LightStyle
import com.qorvode.meliqo.data.prefs.SurfaceTint
import com.qorvode.meliqo.data.prefs.ThemeMode
import com.qorvode.meliqo.tr
import com.qorvode.meliqo.trp
import com.qorvode.meliqo.ui.LocalNavigator
import com.qorvode.meliqo.ui.Routes
import com.qorvode.meliqo.ui.components.ColorPickerSheet
import com.qorvode.meliqo.ui.components.MeliqoSheet
import com.qorvode.meliqo.ui.screens.ColorSample
import com.qorvode.meliqo.ui.screens.ColorStage
import com.qorvode.meliqo.ui.screens.GlassChoice
import com.qorvode.meliqo.ui.screens.GlassSample
import com.qorvode.meliqo.ui.screens.LightStrip
import com.qorvode.meliqo.ui.screens.LookChoices
import com.qorvode.meliqo.ui.screens.Needs
import com.qorvode.meliqo.ui.screens.PERFORMANCE_PAUSES
import com.qorvode.meliqo.ui.screens.PageGround
import com.qorvode.meliqo.ui.screens.ScreenChange
import com.qorvode.meliqo.ui.screens.SettingEntry
import com.qorvode.meliqo.ui.screens.SettingNeeds
import com.qorvode.meliqo.ui.screens.ShowOption
import com.qorvode.meliqo.ui.screens.StopEditor
import com.qorvode.meliqo.ui.screens.WidgetConfigActivity
import com.qorvode.meliqo.ui.screens.accentNote
import com.qorvode.meliqo.ui.screens.rememberColors
import com.qorvode.meliqo.ui.screens.whiteName
import com.qorvode.meliqo.ui.screens.worded
import com.qorvode.meliqo.ui.theme.Backdrop
import com.qorvode.meliqo.ui.theme.BackdropScreen
import com.qorvode.meliqo.ui.theme.ColorMath
import com.qorvode.meliqo.ui.theme.LocalAppSettings
import com.qorvode.meliqo.ui.theme.LocalContainer
import com.qorvode.meliqo.ui.theme.LocalIsDark
import com.qorvode.meliqo.ui.theme.MeliqoIcons
import com.qorvode.meliqo.ui.theme.SpectrumPresets
import com.qorvode.meliqo.ui.theme.ThemeColors
import com.qorvode.meliqo.ui.theme.glassSnap
import com.qorvode.meliqo.ui.theme.isNeutralSeed
import com.qorvode.meliqo.ui.theme.PLAYER_BACKDROP
import com.qorvode.meliqo.ui.theme.screensOnly
import com.qorvode.meliqo.widget.WidgetOptionsStore
import com.qorvode.meliqo.widget.WidgetStyle
import kotlin.math.roundToInt

private val page = SettingsPageId.THEME_COLORS

// ---------------------------------------------------------------------------- The page's merges (plan §2.5)

/**
 * **Theme**: System, Light (pure white with black ink) or Dark (AMOLED pure black — the only dark there is now).
 * The stored pure-black flag is written with Dark to match, and ignored with the others.
 */
enum class ThemeChoice(val label: String) {
    SYSTEM(tr(R.string.system)), LIGHT(tr(R.string.light)), DARK(tr(R.string.dark)),
}

/** The stored theme ([mode], [pureBlack]) as the one control shows it. */
fun themeToMerged(mode: ThemeMode, pureBlack: Boolean): ThemeChoice = when (mode) {
    ThemeMode.SYSTEM -> ThemeChoice.SYSTEM
    ThemeMode.LIGHT -> ThemeChoice.LIGHT
    ThemeMode.DARK -> ThemeChoice.DARK
}

/**
 * What picking [choice] stores, from what was stored ([was]: mode, pure black). Dark is AMOLED black, so it stores
 * pure black; System and Light leave the flag as it was (it is not read there any more).
 */
fun themeToStored(choice: ThemeChoice, was: Pair<ThemeMode, Boolean>): Pair<ThemeMode, Boolean> = when (choice) {
    ThemeChoice.SYSTEM -> ThemeMode.SYSTEM to was.second
    ThemeChoice.LIGHT -> ThemeMode.LIGHT to was.second
    ThemeChoice.DARK -> ThemeMode.DARK to true
}

/** **Glass also on**: "Glass on more of the screen" and "Frosted pages" as chips of one row. */
enum class GlassAlso(val label: String) {
    MORE(tr(R.string.tl_more_of_the_screen)), PAGES(tr(R.string.tl_artist_and_album_pages)),
}

fun glassAlsoToMerged(more: Boolean, frostedPages: Boolean): Set<GlassAlso> =
    setOfNotNull(GlassAlso.MORE.takeIf { more }, GlassAlso.PAGES.takeIf { frostedPages })

/** glass_more, frosted_pages. */
fun glassAlsoToStored(on: Set<GlassAlso>): Pair<Boolean, Boolean> = (GlassAlso.MORE in on) to (GlassAlso.PAGES in on)

// ---------------------------------------------------------------------------- Words

/** The light preset that is the White light ([LightStyle.WHITE]) rather than a split-light preset. */
internal const val THEME_WHITE_LIGHT = "WHITE"
private const val OWN_LIGHT = "CUSTOM"

private fun sourceLabel(v: ColorSource) = when (v) {
    ColorSource.ARTWORK -> tr(R.string.song_s_cover); ColorSource.DYNAMIC -> tr(R.string.wallpaper); ColorSource.CUSTOM -> tr(R.string.your_pick)
}

private fun tintLabel(v: SurfaceTint) = when (v) {
    SurfaceTint.AUTO -> tr(R.string.automatic_2); SurfaceTint.NEUTRAL -> tr(R.string.plain)
    SurfaceTint.ACCENT -> tr(R.string.accent_tint); SurfaceTint.CUSTOM -> tr(R.string.your_color)
}

private fun exactLabel(exact: Boolean) = if (exact) tr(R.string.exactly_as_picked) else tr(R.string.softened)
private fun bandsLabel(bands: Boolean) = if (bands) tr(R.string.bands) else tr(R.string.smooth)
private fun pageColorsLabel(picture: Boolean) = if (picture) tr(R.string.picture_s_color) else tr(R.string.your_accent)
private fun onOff(on: Boolean) = if (on) tr(R.string.tl_on) else tr(R.string.off)
/** Blur and Frost run 30-200% / 0-200% around 100%, which is how the glass is designed: that point says so in words. */
private fun designedOr(percent: String) = if (percent == "100%") tr(R.string.as_designed) else percent
private fun glassPercent(v: Float) = designedOr("${(glassSnap(v) * 100).roundToInt()}%")
private fun glassSliderText(v: Float) = designedOr(percent(v))

private fun strengthText(v: Float) =
    worded(when { v < 0.6f -> tr(R.string.faint); v < 1.4f -> tr(R.string.gentle); v < 2.2f -> tr(R.string.strong); else -> tr(R.string.very_strong) }, v)

/** The light's name as its row says it (White shows as Black on light pages). */
private fun lightLabel(key: String, dark: Boolean) = if (key == THEME_WHITE_LIGHT) whiteName(dark) else SpectrumPresets.label(key)

private fun lightKey(s: AppSettings) = if (s.lightStyle == LightStyle.WHITE) THEME_WHITE_LIGHT else s.spectrumPreset

private fun lightAccentText(s: AppSettings) = if (s.accentLight == 0) tr(R.string.same_as_your_accent) else ColorMath.toHex(s.accentLight)

/** Screen backgrounds' state: the designs picked and on how many screens, with what that screen's own settings are set to. */
private fun backgroundsText(s: AppSettings): String {
    val screens = s.backdrops.screensOnly
    return if (screens.isEmpty()) tr(R.string.designs_or_your_own_photo)
    // (The plural's own leading space is lost when the strings are compiled: the old row read "Auroraon 2 screens".)
    else screens.values.map { Backdrop.parse(it).first.label }.distinct().joinToString(" · ") + " " + trp(R.plurals.on_n_screens, screens.size).trim()
}

/** What a group's ⓘ says: what the part is, then everything its choice changes ([also]: more for the choice made). */
private fun changesInfo(what: String, changes: String, vararg also: String?): String =
    (listOf(tr(R.string.changes, what, changes)) + also.filterNotNull()).joinToString("\n\n")

private fun glassAlsoText(s: AppSettings) =
    glassAlsoToMerged(s.view.glass.more, s.frostedPages).joinToString(" · ") { it.label }.ifBlank { tr(R.string.tl_none) }

/**
 * "Reset this page": one line per row that differs from how Meliqo comes ("Theme: Black → System"), as the confirm
 * lists them. [dark]: Meliqo is in dark mode now (the White light is named Black on light pages).
 */
fun themeColorsChanges(s: AppSettings, dark: Boolean): List<String> {
    val d = s.asItComes()
    val out = ArrayList<String>()
    fun line(changed: Boolean, title: Int, now: String, default: String) { if (changed) out += resetLine(tr(title), now, default) }
    line(s.themeMode != d.themeMode, R.string.theme, themeToMerged(s.themeMode, s.pureBlack).label, themeToMerged(d.themeMode, d.pureBlack).label)
    line(LookChoices.screenChange(s) != LookChoices.screenChange(d), R.string.changing_screens, LookChoices.screenChange(s).label, LookChoices.screenChange(d).label)
    line(s.reduceMotion != d.reduceMotion, R.string.reduce_motion, onOff(s.reduceMotion), onOff(d.reduceMotion))
    // The screen's own settings (how strong the theme's color lies over them, whether they move and fade) go back with it.
    // The player's own background is Player's (its "Which background" row), not this page's: it stays.
    line(
        s.backdrops.screensOnly != d.backdrops.screensOnly || s.backdropDim != d.backdropDim || s.backdropMotion != d.backdropMotion || s.view.backdropFade != d.view.backdropFade,
        R.string.screen_backgrounds, if (s.backdrops.screensOnly.isEmpty()) tr(R.string.tl_none) else backgroundsText(s), tr(R.string.tl_none),
    )
    line(LookChoices.glass(s) != LookChoices.glass(d), R.string.glass, LookChoices.glass(s).label, LookChoices.glass(d).label)
    line(s.view.glass.blur != d.view.glass.blur, R.string.glass_blur, glassPercent(s.view.glass.blur), glassPercent(d.view.glass.blur))
    line(s.view.glass.frost != d.view.glass.frost, R.string.glass_frost, glassPercent(s.view.glass.frost), glassPercent(d.view.glass.frost))
    line(s.view.glass.more != d.view.glass.more || s.frostedPages != d.frostedPages, R.string.tl_glass_also_on, glassAlsoText(s), glassAlsoText(d))
    return out
}

// ---------------------------------------------------------------------------- The page

/**
 * Settings → Theme & colors (1.8.4's map, plan §2.3), rebuilt with the kit. This file is the only place for the page:
 * its composable, its lines in Settings' search ([themeColorsIndex]), its "Reset this page" keys
 * ([themeColorsLookKeys]), its line on the root ([themeColorsValue]) and the old group names it answers to
 * ([themeColorsOldGroups]).
 *
 * Three groups: Theme and motion · Glass · Home-screen widgets (the last only while a Meliqo widget is on the home
 * screen). The themes and every color choice are gone: dark is AMOLED pure black and light is pure white with black
 * ink (see themeColors), so this page is the mode, how screens change, screen backgrounds, motion and glass. The
 * pinned preview is the Color page's sample: your Meliqo in dark and in light, its three parts numbered.
 */
@Composable
fun ThemeColorsPage(bottomPadding: Dp, find: String? = null, showBack: Boolean = true, onSearch: (() -> Unit)? = null) {
    val s = LocalAppSettings.current
    val prefs = LocalContainer.current.settings
    val nav = LocalNavigator.current
    val dark = LocalIsDark.current
    val d = s.asItComes()
    val widgets = placedWidgets()

    SettingsPageScaffold(
        page.title, bottomPadding, showBack = showBack, onSearch = onSearch, find = find,
        reset = PageReset(themeColorsChanges(s, dark)) {
            val player = s.backdrops[PLAYER_BACKDROP]
            prefs.resetLookKeys(themeColorsLookKeys)
            // "backdrops" holds the player's own background too (Player's row): only the screens' go back.
            if (player != null) prefs.setBackdrops(mapOf(PLAYER_BACKDROP to player))
            // How screens change isn't part of a Look: put back by its own setter.
            LookChoices.setScreenChange(prefs, LookChoices.screenChange(d))
        },
        preview = { strip -> ThemePreview(strip) }, previewHeight = 170.dp,
    ) {
        if (s.performanceMode) item("performance") { PerformanceNote() }

        group(tr(R.string.tl_theme_and_motion)) {
            val theme = themeToMerged(s.themeMode, s.pureBlack)
            ChoiceRow(
                tr(R.string.theme), ThemeChoice.entries, theme, { it.label }, info = tr(R.string.tl_theme_info),
                changed = s.themeMode != d.themeMode,
            ) { picked ->
                val (mode, black) = themeToStored(picked, s.themeMode to s.pureBlack)
                prefs.setThemeMode(mode)
                prefs.setPureBlack(black)
            }
            val change = LookChoices.screenChange(s)
            ChoiceRow(
                tr(R.string.changing_screens), ScreenChange.entries, change, { it.label }, info = tr(R.string.changing_screens_info),
                changed = change != LookChoices.screenChange(d),
            ) { LookChoices.setScreenChange(prefs, it) }
            SwitchRow(
                tr(R.string.reduce_motion), s.reduceMotion, value = tr(R.string.calmer_quicker_animations),
                info = tr(R.string.no_drifting_backgrounds_no_artwork_bounce), changed = s.reduceMotion != d.reduceMotion,
            ) { prefs.setReduceMotion(it) }
            LinkRow(
                tr(R.string.screen_backgrounds), value = backgroundsText(s), icon = MeliqoIcons.Photo,
                changed = s.backdrops.screensOnly.isNotEmpty() || s.backdropDim != d.backdropDim || s.backdropMotion != d.backdropMotion || s.view.backdropFade != d.view.backdropFade,
            ) { nav.go(Routes.BACKGROUNDS) }
        }

        group(tr(R.string.glass)) {
            val choice = LookChoices.glass(s)
            val look = s.view.glass
            // The sliders need Android 12's blur: below it the bars are solid, and the row's ⓘ says so.
            val blurs = Build.VERSION.SDK_INT >= 31
            PickCardsRow(
                tr(R.string.glass), GlassChoice.entries, choice, { it.label },
                info = listOfNotNull(tr(R.string.glass_kinds_what_differs), if (blurs) null else tr(R.string.glass_needs_android_12)).joinToString("\n\n"),
                changed = choice != LookChoices.glass(d), exampleScale = 1f,
                onPick = { LookChoices.setGlass(prefs, it) },
            ) { GlassSample(it) }
            if (choice != GlassChoice.OFF && blurs) {
                // Not on Clear: it has next to no blur to set.
                if (choice != GlassChoice.LIQUID_CLEAR) SliderRow(
                    tr(R.string.glass_blur), look.blur, GlassLook.BLUR_RANGE, ::glassSliderText, info = tr(R.string.glass_blur_info),
                    changed = look.blur != d.view.glass.blur,
                ) { prefs.setGlassBlur(glassSnap(it)) }
                SliderRow(
                    tr(R.string.glass_frost), look.frost, GlassLook.FROST_RANGE, ::glassSliderText, info = tr(R.string.glass_frost_info),
                    changed = look.frost != d.view.glass.frost,
                ) { prefs.setGlassFrost(glassSnap(it)) }
            }
            val also = glassAlsoToMerged(look.more, s.frostedPages)
            fun set(part: GlassAlso, on: Boolean) {
                val (more, pages) = glassAlsoToStored(if (on) also + part else also - part)
                if (more != look.more) prefs.setGlassMore(more)
                if (pages != s.frostedPages) prefs.setFrostedPages(pages)
            }
            ShowChipsRow(
                tr(R.string.tl_glass_also_on), GlassAlso.entries.map { part -> ShowOption(part.label, part in also) { set(part, it) } },
                info = GlassAlso.MORE.label + ": " + tr(R.string.glass_on_more_of_the_screen_detail) + ". " + tr(R.string.glass_on_more_of_the_screen_info) +
                    "\n\n" + GlassAlso.PAGES.label + ": " + tr(R.string.artist_album_and_playlist_pages_sit),
                changed = look.more != d.view.glass.more || s.frostedPages != d.frostedPages,
            )
        }

        // Only while a Meliqo widget is on the home screen: each opens its own settings (the same screen as holding it).
        if (widgets.isNotEmpty()) group(tr(R.string.home_screen_widgets), info = tr(R.string.each_widget_can_have_its_own)) {
            val context = LocalContext.current
            widgets.forEach { w ->
                LinkRow(w.label, value = if (w.own) tr(R.string.your_own_settings) else tr(R.string.as_designed), changed = w.own) {
                    context.startActivity(
                        Intent(context, WidgetConfigActivity::class.java).putExtra(AppWidgetManager.EXTRA_APPWIDGET_ID, w.id).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                    )
                }
            }
        }
    }
}

/**
 * The pinned preview: your Meliqo as it is now, in dark and in light side by side, the three parts numbered (① the
 * light, ② the accent, ③ the background); as a strip, one row of it in the mode Meliqo is in.
 */
@Composable
private fun ThemePreview(strip: Boolean) {
    val s = LocalAppSettings.current
    if (strip) {
        val song by LocalContainer.current.player.currentSong.collectAsState()
        Box(Modifier.fillMaxSize().padding(3.dp), contentAlignment = Alignment.Center) { ColorStage(rememberColors(s, LocalIsDark.current), song, compact = true) }
    } else Row(Modifier.fillMaxSize().padding(10.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        ColorSample(rememberColors(s, true), Modifier.weight(1f), marks = true)
        ColorSample(rememberColors(s, false), Modifier.weight(1f), marks = true)
    }
}

/**
 * A light in the pick sheet: a large ring and strip of it on the page's real background, so lights that look alike
 * as small swatches (Sunset, Ember, Gold; Ocean, Ice, Aurora) can be told apart. [empty]: your own, with no colors yet.
 */
@Composable
private fun LightSwatch(c: ThemeColors, empty: Boolean) {
    val shape = RoundedCornerShape(12.dp)
    Box(Modifier.fillMaxWidth().height(76.dp).clip(shape).border(1.dp, c.line, shape)) {
        PageGround(c, Modifier.matchParentSize())
        Row(Modifier.fillMaxSize().padding(horizontal = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            val outline = Brush.linearGradient(listOf(c.ink3, c.ink3))
            Box(Modifier.size(40.dp).clip(CircleShape).border(4.dp, if (empty) outline else Brush.sweepGradient(c.ring), CircleShape), contentAlignment = Alignment.Center) {
                if (empty) Icon(MeliqoIcons.Add, null, Modifier.size(18.dp), tint = c.scheme.onBackground)
            }
            Spacer(Modifier.width(12.dp))
            Box(Modifier.weight(1f).height(14.dp).clip(CircleShape).background(if (empty) outline else Brush.horizontalGradient(*c.run.toTypedArray())))
        }
    }
}

/**
 * At the top of a page of the look while Performance mode is pausing some of its effects (as the old pages said it):
 * a card with its switch, which turns Performance mode off. The kit has no such part yet.
 */
@Composable
internal fun PerformanceNote() {
    val prefs = LocalContainer.current.settings
    SettingsGroup(null) {
        SwitchRow(
            tr(R.string.performance_mode_is_on), true, value = tr(R.string.some_of_these_effects_are_paused),
            info = tr(R.string.paused_you_can_still_change_them, PERFORMANCE_PAUSES.lowercase()),
        ) { prefs.setPerformanceMode(it) }
    }
}

/** A Meliqo widget on the home screen: its name there, and whether it has settings of its own. */
private class PlacedWidget(val id: Int, val label: String, val own: Boolean)

/** The Meliqo widgets on the home screen now, looked at again whenever the page comes back (one added or removed meanwhile). */
@Composable
private fun placedWidgets(): List<PlacedWidget> {
    val context = LocalContext.current
    val manager = remember { AppWidgetManager.getInstance(context) }
    var tick by remember { mutableStateOf(0) }
    val lifecycle = androidx.lifecycle.compose.LocalLifecycleOwner.current.lifecycle
    LaunchedEffect(lifecycle) { lifecycle.currentStateFlow.collect { if (it == androidx.lifecycle.Lifecycle.State.RESUMED) tick++ } }
    return remember(tick) {
        WidgetStyle.entries.flatMap { style ->
            runCatching { manager.getAppWidgetIds(android.content.ComponentName(context, style.provider)).toList() }.getOrDefault(emptyList()).map { id ->
                val label = runCatching { manager.getAppWidgetInfo(id).loadLabel(context.packageManager) }.getOrNull() ?: style.name
                PlacedWidget(id, label, own = !WidgetOptionsStore.get(context, id).isDefault)
            }
        }
    }
}

// ---------------------------------------------------------------------------- The page's parts for the map

/** The root's line for Theme & colors: the glass and the theme ("Frosted Glass · Dark"). */
fun themeColorsValue(s: AppSettings, dark: Boolean): String = listOf(
    when { s.liquidGlass -> tr(R.string.liquid_glass); s.frostedGlass -> tr(R.string.frosted_glass); else -> tr(R.string.solid_bars) },
    themeToMerged(s.themeMode, s.pureBlack).label,
).joinToString(" · ")

/**
 * The look settings "Reset this page" puts back: every look setting the page's rows write, with the backgrounds the
 * Screen backgrounds row leads to. (How screens change isn't a look setting: the page's reset puts it back itself.)
 */
val themeColorsLookKeys: List<String> = listOf(
    "theme_mode", "pure_black", "reduce_motion",
    "backdrops", "backdrop_dim", "backdrop_motion", "backdrop_fade",
    "liquid_glass", "glass_kind", "frosted_glass", "glass_blur", "glass_frost", "glass_more", "frosted_pages",
)

/** Old group titles → this page's groups (their titles are their keys). The color groups are gone with the themes. */
val themeColorsOldGroups: Map<String, String> by lazy {
    val motion = tr(R.string.tl_theme_and_motion)
    mapOf(
        tr(R.string.theme) to motion, tr(R.string.motion) to motion,
        tr(R.string.backgrounds) to motion,
    )
}

/** The page's lines in Settings' search, each in the group it is drawn in. */
val themeColorsIndex: List<SettingEntry> by lazy {
    val motion = tr(R.string.tl_theme_and_motion)
    val pages = motion
    val glass = tr(R.string.glass)
    with(SettingNeeds) {
        listOf(
            SettingEntry(page, motion, tr(R.string.theme), tr(R.string.dark_light_system_mode_night) + " " + tr(R.string.pure_black) + " " + tr(R.string.black) + " " + tr(R.string.amoled_oled)),
            SettingEntry(page, motion, tr(R.string.changing_screens), listOf(R.string.motion, R.string.fades_between_screens_keywords, R.string.slide_between_screens_keywords, R.string.fades_between_screens, R.string.slide_between_screens).joinToString(" ") { tr(it) }),
            SettingEntry(page, motion, tr(R.string.reduce_motion), tr(R.string.animations_accessibility) + " " + tr(R.string.motion)),
            SettingEntry(page, pages, tr(R.string.screen_backgrounds), tr(R.string.backgrounds) + " " + tr(R.string.wallpaper_photo_pattern_design) + " " + tr(R.string.solid_color)),
            // On the Screen backgrounds screen, which the row above opens.
            SettingEntry(page, pages, tr(R.string.now_playing_background_fades), tr(R.string.now_playing_background_fades_keywords)),
            // The old titles stay as search words.
            SettingEntry(page, glass, tr(R.string.glass), tr(R.string.blur_transparent) + " " + tr(R.string.liquid_glass) + " " + tr(R.string.frosted_glass) + " " + tr(R.string.glass_style)),
            SettingEntry(page, glass, tr(R.string.glass_blur), tr(R.string.glass_blur_info), needs = turnOn(tr(R.string.frosted_glass)) { (it.frostedGlass || it.liquidGlass) && !(it.liquidGlass && it.glassKind == GlassKind.CLEAR) }),
            SettingEntry(page, glass, tr(R.string.glass_frost), tr(R.string.glass_frost_info), needs = turnOn(tr(R.string.frosted_glass)) { it.frostedGlass || it.liquidGlass }),
            SettingEntry(page, glass, tr(R.string.tl_glass_also_on), listOf(R.string.glass_on_more_of_the_screen, R.string.glass_on_more_of_the_screen_detail, R.string.frosted_pages, R.string.blur_artist_album_playlist).joinToString(" ") { tr(it) }),
            SettingEntry(page, tr(R.string.home_screen_widgets), tr(R.string.home_screen_widgets), tr(R.string.widget_background_transparent_see_through_color)),
        )
    }
}
