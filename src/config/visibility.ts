// For hiding components/cards in settings menus
// NOTE: not for use in states; these are constants that will permanently hide 
//       settings menu options intended to prevent end-user from making breaking
//       changes to pre-configured tablets

// TODO: figure out device owner exclusive options for all tabs

// TODO: Dashboard tab config
// TODO: Dynamically hide dashboard tab if dashboard mode is not enabled?

// TODO: Proximity detect display settings (don't have capable device)

export const TABS_VISIBILITY_CONFIG = {
  showGeneralTab: true,
  showDashboardTab: true,
  showDisplayTab: true,
  showSecurityTab: true,
  showAdvancedTab: true,
}

export const WELCOME_SCREEN_VISIBILITY_CONFIG = {
  /* Navigation */
  showWelcomeScreen: false,
  showFeatures: true, // Showing features can cause low-DPI screens to require scrolling
  showCloudPromo: true,
  showTapHint: true,
}

export const GENERAL_TAB_VISIBILITY_CONFIG = {
  /** Common Settings */
  showLanguageSelect: true,
  showDisplayModeSelect: true,
  showHowToUseInfo: true,
  // showPasswordCard: boolean; // Should never hide entire card
  showPasswordModeToggle: true,
  showPasswordMaxAttemptsField: true,
  
  /** WebView Only */
  /*** URL Input */
  showUrlInputCard: true, // disable e.g. if pre-loading local HTML
  showDashboardModeToggle: TABS_VISIBILITY_CONFIG.showDashboardTab && true,
  showUrlInputField: true,
  showLocalHtmlUpload: true,
  /*** Basic Auth */
  showBasicAuthCard: true,
  showBasicAuthHelp: true,
  alwaysShowBasicAuthPassword: false, // Show BasicAuth password field even if user is empty to avoid confusing technicians
  /*** URL Rotation */
  showUrlRotationCard: true,
  showUrlRotationIntervalField: true,
  showUrlRotationPauseOnTouchToggle: true,
  // TODO: Additional pause while in use?
  /*** URL Planner */
  showUrlPlannerCard: true,
  /*** Inactivity Return */
  showInactivityReturnCard: true,
  showInactivityTimeoutField: true,
  showInactivityResetTimerOnPageLoadToggle: true,
  showInactivityClearCacheOnReturnToggle: true,
  showInactivityScrollToTopOnStartPageToggle: true,
  showInactivityReturnHelp: true,
  /*** Reload on Error */
  showReloadOnErrorCard: true,
  showReloadHideErrorUrlToggle: true,
  showReloadAlwaysLoadFromNetworkToggle: true,
  /*** PDF Reader */
  showPdfReaderCard: true,
  /*** Printing */
  showPrintingCard: true,
  showWindowPrintEnableToggle: true,
  showWindowPrintDefaultPaperSize: true,
  showSilentPrintEnableToggle: true,
  // EscPosPrinterSection.tsx
  showSilentPrintToPrinterToggle: true,
  showSilentPrintToPrinterDisplay: true,
  showSilentDotsWidthField: true,
  showSilentFeedSlider: true,
  showSilentCutPaperToggle: true,
  showSilentRestrictOriginToggle: true,
  showSilentPrintTestPageToggle: true,
  showSilentPrintInfo: true,
  /*** WebView Back Button */
  showWebViewBackButtonToggle: true,
  // TODO: position filters?
  /*** WebView Restart */
  showWebViewRestartToggle: true,
  showWebViewRestartSlider: true,
  /*** WebView Session Reset*/
  showWebViewSessionResetToggle: true,
  /*** Background Apps */
  showBackgroundAppsCard: true,
  
  /** Media Player Only */
  /*** Media Playlist */
  showMediaPlaylistCard: true,
  showMediaPlaylistFilePicker: true,
  showMediaPlaylistUrlEntry: true,
  /*** Media Playback */
  showMediaPlaybackCard: true,
  showMediaPlaybackAutoToggle: true,
  showMediaPlaybackLoopToggle: true,
  showMediaPlaybackShuffleToggle: true,
  showMediaPlaybackMuteVideoToggle: true,
  showMediaPlayerOfflineCacheToggle: true,
  showMediaPlayerUnattendedPlaybackToggle: true,
  showMediaPlayerDefaultDurationFieldToggle: true,
  /** Media Playback Display */
  showMediaPlaybackDisplayCard: true,
  showMediaPlaybackControlsToggle: true,
  showMediaPlaybackFitSelect: true,
  showMediaPlaybackBackgroundColorField: true,
  showMediaPlaybackCrossfadeToggle: true,
  showMediaPlaybackCrossfadeTimeField:true, 

  /** External App Only */
  /*** App Mode Single/Multi */
  showExternalAppModeSelectCard: true,
  /*** Selected App(s) */
  showApplicationSelectCard: true,
  showApplicationSelectField: true,
  showApplicationSelectButton: true,
  /*** Additional Apps */
  showAdditionalAppInfo: true, // "Additional Managed" if Single, "Applications" if Multi
  showAdditionalApplicationSelectCard: true,
  showAdditionalApplicationSelectButton: true,
  /*** Multi App Color */
  showMultiAppAppearanceCard: true,
  showMultiAppColorPicker: true,
  showMultiAppCustomColor: true,
  showMultiAppHeadingToggle: true,
  showMultiAppHeadingInput: true,
  showMultiAppHeadingLogoSelect: true,
  showMultiAppHeadingPreview: true,
  showMultiAppAppearanceResetButton: true,
}

// TODO: Dynamically hide tab if dashboard mode is not enabled?
/*
  Card: icon size (no options to hide)
  Card: tile pages
    Switch: auto-hide nav bar
      Slider: hide after seconds
    Switch: swipe between tiles
    Switch: keep tiles loaded
  Card: start on (no options to hide)
  Card: dashboard tiles (no options to hide)
*/
export const DASHBOARD_TAB_VISIBILITY_CONFIG = {}

export const DISPLAY_TAB_VISIBILITY_CONFIG = {
  /** Brightness Control */
  showBrightnessControlCard: true,
  /** Manual Brightness */
  showManualBrightnessCard: true,
  /** Auto Brightness */
  showAutoBrightnessCard: true,
  // showAutoBrightnessToggle: true,
  // showAutoBrightnessMinimum: true,
  // showAutoBrightnessMaximum: true,
  // showAutoBrightnessOffset: true,
  /** Screen Always On */
  showScreenAlwaysOnCard: true,
  showKeepScreenOnToggle: true,
  showAutoWakeScreenToggle: true,
  /** Screensaver */
  showScreensaverExternalAppHint: true,
  showScreensaverCard: true,
  showScreensaverEnableToggle: true,
  showScreensaverStyleSelect: true,
  showScreensaverBrightness: true,
  showScreensaverFadeOut: true,
  showScreensaverInactivityDelay: true,
  showScreensaverMotionFaceToggle: true,
  showScreensaverMotionDetectToggle: true,
  showScreensaverMotionDetectSensitivity: true,
  showScreensaverMotionDetectCamera: true,
  showProximityDetectToggle: true,
  //TODO: Proximity detect options (need capable device)
  showScreensaverSleepScheduleCard: true,
  showScreensaverHowItWorksInfo: true,
  /** System Status Bar */
  showStatusBarCard: true,
  showStatusBarLayoutInfo: true,
  showStatusBarThemeSelect: true,
  showStatusBarCustomizationMenu: true,
  showStatusBarBatteryToggle: true,
  showStatusBarWiFiToggle: true,
  showStatusBarBluetoothToggle: true,
  showStatusBarVolumeToggle: true,
  showStatusBarTimeToggle: true,
  showStatusBarExternalAppOptions: true,
  showStatusBarExternalAppOverlayToggle: true,
  showStatusBarExternalAppReturnToggle: true,
  showStatusBarHint: true,
  /** Web Page Zoom */
  showWebPageZoomCard: true,
  showWebPageZoomModeSelect: true,
  showWebPageZoomSlider: true,
  showWebPageUserZoomToggle: true,
  /** Page Edges */
  showPageEdgesCard: true,
  showDisableOverscrollToggle: true,
  showPullToRefreshToggle: true,
  /** User Agent */
  showWebUserAgentField: true,
  /** Screen Orientation */
  showScreenOrientationSelect: true,
  /** Web Media */
  showWebMediaCard: true,
  showWebMediaPauseHiddenToggle: true,
  showWebMediaPausePageToggle: true,
  showWebMediaIntercomToggle: true,
  /** Keyboard Mode */
  showKeyboardModeCard: true,
};

export const SECURITY_TAB_VISIBILITY_CONFIG = {
  /** Lock Mode */
  showLockModeCard: true,
  /** AutoLaunch */
  showAutoLaunchCard: true,
  showAutoLaunchBootToggle: true,
  showAppearOnTopInfo: true,
  showDefaultLauncherToggle: true,
  /** Return to Settings */
  showReturnToSettingsCard: true,
  showReturnTapModeSelect: true,
  showReturnNumTapsField: true,
  showReturnTapTimeoutField: true,
  showTapButtonPositionSelect: true,
  showTapButtonVisibilityToggle: true,
  showReturnAltVolumeControlToggle: true,
  showVolumeControlSelect: true,
  showVolumeMinimumField: true,
  /** Touch Blocking */
  showTouchBlockingCard: true,
  /** URL Filtering */
  showUrlFilteringCard: true,
  showUrlFilteringToggle: true,
  showUrlFilterModeSelect: true,
  showUrlFilterAddPatternField: true,
  showBlockedNotificationToggle: true,
  showUrlFilteringInfo: true,
  /** External App Options */
  showExternalAppAutoLaunchToggle: true,
  showExternalAppBackButtonSelect: true,
  showExternalAppTimerField: true,
  /** Lock Screen Controls */
  showLockScreenControlsCard: true,
  showLockScreenControlsToggle: true,
  showLockScreenControlsInfo: true,
  showLockScreenCotnrolsWifiToggle: true,
  showLockScreenControlsBluetoothToggle: true,
  showLockScreenControlsEmergencyToggle: true,
  showLockScreenControlsAudioToggle: true,
  showLockScreenControlsFlashlightToggle: true,
  showLockScreenControlsBrightnessToggle: true,
  showLockScreenControlsRotationToggle: true,
  /** Footer */
  showReturnToSettingsInfo: true,
  showReturnMechanismInfo: true,
};

export const ADVANCED_TAB_VISIBILITY_CONFIG = {
  /*** Cloud Management */
  showCloudManagementCard: true,
  showCloudQrScanButton: true,
  showCloudZeroTouchHelp: true,
  /*** Updates */
  showUpdatesCard: true,
  // Always show SSL certs
  /*** Trusted Certs */
  showTrustedCertsCard: true,
  /*** REST API */
  showRestApiCard: true,
  showRestApiEnableToggle: true,
  showRestPortField: true,
  showRestApiKeyField: true,
  showRestAllowRemoteControlToggle: true,
  showRestCameraRotationField: true,
  showRestLiveCameraToggle: true,
  showRestBackCameraToggle: true,
  showRestFpsField: true,
  showRestStreamQualityField: true,
  showRestStreamMaxWidthField: true,
  showRestAvailableEndpoints: true,
  showRestHomeAssistantRestfulInfo: true,
  /*** MQTT */
  showMqttCard: true,
  showMqttEnableToggle: true,
  showMqttBrokerUrlField: true,
  showMqttPortField: true,
  showMqttCredentials: true,
  showMqttClientIdField: true,
  showMqttDeviceNameField: true,
  showMqttBaseTopicField: true,
  showMqttDiscoveryPrefixField: true,
  showMqttStatusIntervalField: true,
  showMqttAllowRemoteControlToggle: true,
  showMqttAlwaysOnMotionDetectionToggle: true,
  showMqttPublishScreenshotToggle: true,
  showMqttPublishScreenshotAutoToggle: true,
  showMqttPublishScreenshotIntervalField: true,
  showMqttPublishScreenshotQualityField: true,
  showMqttPublishScreenshotMaxWidthField: true,
  showMqttPublishCameraSnapsToggle: true,
  showMqttPublishCameraSnapsAutoToggle: true,
  showMqttPublishCameraSnapsIntervalField: true,
  showMqttPublishCameraSnapsQualityField: true,
  showMqttHomeAssistantAutoDiscoverInfo: true,
  /** Accessibility Service */
  showAccessibilityServiceCard: true,
  /** Backup & Restore */
  showBackupRestoreCard: true,
  /** Android System Settings */
  showAndroidSystemSettingsCard: true,
  showAndroidAllSettingsButton: true,
  showAndroidWifiSettingsButton: true,
  showAndroidSoundSettingsButton: true,
  showAndroidDisplaySettingsButton: true,
  showAndroidBluetoothSettingsButton: true,
  showAndroidDateTimeSettingsButton: true,
  showAndroidAppsSettingsButton: true,
  /** Actions */
  showActionsCard: true,
  showSettingsResetButton: true,
  showRemoveDeviceOwnerButton: true,
  showExitKioskModeButton: true,
};
