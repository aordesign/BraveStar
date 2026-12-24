plugins {
    id("com.android.application")
}

android {
    namespace = "io.github.aordesign.bravestar"
    compileSdk = 36

    defaultConfig {
        // The app's permanent ID. Do not change it after the first release: phones would treat it as a different app,
        // and saved progress would not carry over.
        applicationId = "io.github.aordesign.bravestar"
        minSdk = 24          // Android 7.0 and newer
        targetSdk = 36       // Android 16
        versionCode = 1      // increase by 1 for every update you upload
        versionName = "1.0"
    }

    buildTypes {
        release {
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
