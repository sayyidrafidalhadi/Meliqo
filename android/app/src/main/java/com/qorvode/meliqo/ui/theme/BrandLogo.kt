package com.qorvode.meliqo.ui.theme

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.qorvode.meliqo.R
import com.qorvode.meliqo.tr

/** The brand tagline under the wordmark, as it stands in the logo itself (a name, in every language). */
const val MELIQO_TAGLINE = "Your Music, Your Vibe"

/**
 * The Meliqo wordmark (white on black, as in the logo). [boxed] puts it on its own black banner, for light pages;
 * without it the page's own dark ground shows through (the welcome and TV screens). [tagline] adds "Your Music,
 * Your Vibe" under the name, spaced out as it stands in the logo.
 */
@Composable
fun MeliqoLogo(modifier: Modifier = Modifier, boxed: Boolean = false, tagline: Boolean = false) {
    Column(
        modifier
            .then(if (boxed) Modifier.clip(RoundedCornerShape(18.dp)).background(Color.Black) else Modifier)
            .padding(horizontal = 24.dp, vertical = if (boxed) 18.dp else 0.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Image(
            painterResource(R.drawable.meliqo_logo), tr(R.string.app_name),
            Modifier.width(260.dp),
        )
        if (tagline) Text(
            MELIQO_TAGLINE, color = Color.White.copy(alpha = 0.75f),
            style = androidx.compose.ui.text.TextStyle(fontSize = 11.sp, letterSpacing = 3.sp),
            textAlign = TextAlign.Center, modifier = Modifier.padding(top = 10.dp),
        )
    }
}
