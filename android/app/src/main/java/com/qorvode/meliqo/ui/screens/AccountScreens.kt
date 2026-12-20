package com.qorvode.meliqo.ui.screens

import com.qorvode.meliqo.R
import com.qorvode.meliqo.tr
import com.qorvode.meliqo.trp
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.heightIn
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.semantics.clearAndSetSemantics
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.qorvode.meliqo.ui.components.MeliqoButton
import com.qorvode.meliqo.ui.components.MeliqoOutlinedButton
import com.qorvode.meliqo.ui.components.MeliqoTextButton
import com.qorvode.meliqo.ui.theme.LocalAppSettings
import com.qorvode.meliqo.ui.theme.LocalContainer
import com.qorvode.meliqo.ui.theme.MeliqoIcons
import com.qorvode.meliqo.ui.theme.MeliqoTokens
import com.qorvode.meliqo.ui.theme.drawMeliqoAvatar
import kotlinx.coroutines.launch

/**
 * The listener's picture, wherever Meliqo shows who they are: a kept profile's picture (from before the Meliqo
 * Account option was removed), else (signed in) their Google picture, else their initial on glass ringed in
 * split light (with a kept profile), else a person.
 */
@Composable
fun ProfilePicture(modifier: Modifier = Modifier, description: String = tr(R.string.your_account)) {
    val c = LocalContainer.current
    val s = LocalAppSettings.current
    val profile by c.account.profile.collectAsState()
    val p = profile
    BoxWithConstraints(
        modifier.clip(CircleShape).background(com.qorvode.meliqo.ui.components.glassFill(1.4f))
            .border(if (p != null) 1.5.dp else 1.dp, if (p != null) MeliqoTokens.spectrumRing() else com.qorvode.meliqo.ui.components.glassEdge(), CircleShape),
        contentAlignment = Alignment.Center,
    ) {
        val side = maxWidth
        when {
            p != null && p.picture > 0 && c.account.pictureFile.exists() -> coil3.compose.AsyncImage(
                coil3.request.ImageRequest.Builder(LocalContext.current).data(c.account.pictureFile)
                    .memoryCacheKey("account#${p.picture}").diskCacheKey("account#${p.picture}").build(),
                description, Modifier.fillMaxSize(), contentScale = ContentScale.Crop,
            )
            p != null && com.qorvode.meliqo.ui.theme.MeliqoAvatar.of(p.avatar) != null -> {
                val a = com.qorvode.meliqo.ui.theme.MeliqoAvatar.of(p.avatar)!!
                AvatarArt(a, Modifier.fillMaxSize().clearAndSetSemantics { contentDescription = description })
            }
            p != null -> Text(
                p.name.trim().take(1).uppercase(), Modifier.clearAndSetSemantics { contentDescription = description },
                color = MaterialTheme.colorScheme.onSurface,
                style = MaterialTheme.typography.titleMedium.copy(fontSize = (side.value * 0.42f).sp, fontWeight = FontWeight.Light),
            )
            s.isLoggedIn && s.accountAvatar.isNotBlank() -> coil3.compose.AsyncImage(s.accountAvatar, description, Modifier.fillMaxSize())
            else -> Icon(MeliqoIcons.Person, description, Modifier.size(side * 0.52f), tint = MaterialTheme.colorScheme.onSurface)
        }
    }
}

/** One of Meliqo's own profile pictures, drawn at any size (clip it to a circle). */
@Composable
fun AvatarArt(avatar: com.qorvode.meliqo.ui.theme.MeliqoAvatar, modifier: Modifier = Modifier) {
    androidx.compose.foundation.Canvas(modifier) { drawMeliqoAvatar(avatar) }
}
