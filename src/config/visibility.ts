// For hiding components/cards in settings menus
// NOTE: not for use in states; these are constants that will permanently hide settings menu options

export const TABS_VISIBILITY_CONFIG = {
  showGeneralTab: true,
  showDashboardTab: true, // true, //
  showDisplayTab: true,
  showSecurityTab: true,
  showAdvancedTab: true,
}

export const WELCOME_SCREEN_VISIBILITY_CONFIG = {
  /* Navigation */
  showWelcomeScreen: true,
  showFeatures: true, // Showing features can cause low-DPI screens to require scrolling
  showCloudPromo: true,
  showTapHint: true,
}

// TODO: figure out device owner exclusive options for all tabs

// TODO: Media, external app exclusive options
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
  // TODO: silent print fields are in EscPosPrinterSection.tsx, not GeneralTab.tsx
  showSilentWidthField: true,
  showSilentFeedToggle: true,
  showSilentFeedSlider: true,
  showSilentCutPaperToggle: true,
  showSilentRestrictOriginToggle: true,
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
  /** TODO: Media Player Only */
  
  /** TODO: External App Only */

}

// TODO: Dashboard tab config
// TODO: Hide tab if not enabled?
export const DASHBOARD_TAB_VISIBILITY_CONFIG = {}

export const DISPLAY_TAB_VISIBILITY_CONFIG = {
  /** Brightness Control */
  showBrightnessControlCard: true,
  /** Manual Brightness */
  showManualBrightnessSlider: true,
  /** Auto Brightness */
  showAutoBrightnessCard: true,
  showAutoBrightnessToggle: true,
  showAutoBrightnessMinimum: true,
  showAutoBrightnessMaximum: true,
  showAutoBrightnessOffset: true,
  /** Screen Always On */
  showScreenAlwaysOnCard: true,
  showKeepScreenOnToggle: true,
  showAutoWakeScreenToggle: true,
  /** Screensaver */
  showScreensaverCard: true,
  showScreensaverStyleSelect: true,
  showScreensaverBrightness: true,
  showScreensaverInactivityDelay: true,
  showScreensaverMotionDetectToggle: true,
  showScreensaverMotionDetectSensitivity: true,
  showScreensaverMotionDetectCamera: true,
  showProximityDetectToggle: true,
  //TODO: Proximity detect options (need capable device)
}

export const SECURITY_TAB_VISIBILITY_CONFIG = {}

// TODO: ApiSettingsSection.tsx & MqttSettingsSection.tsx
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
  showRestApiCard:true,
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
  showMqttPublishCameraSnapsToggle: true,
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
}

/*
## Display tab ##
  Card: screensaver
    Switch: enable (always visible)
      OptionList: Screensaver style
        Option: dim
          Slider: fade out (under brightenss if dim enabled)
        Option: webpage (no options to hide if enabled)
        Option: video/image
          Upload: media select
          Switch: loop
      Slider: brightness
      Field: inactivity delay
      Switch: detection enable
        List: sensitivity
        Switch: face only
        List: camera pos
      Switch: proximity detection
        (options unknown; no sensor on emulator)
  Card: sleep schedule (no options to hide)
  Card: status bar
    Switch: enable (always show)
      OptionList: light/dark theme
      Text: customize items
        Switch: battery
        Switch: wifi
        Switch: bluetooth
        Switch: volume
        Switch: time
  Card: web page zoom
    OptionList: std vs home assistant
    Buttons/slider: percentage
    Switch: disable user zoom
  Card: page edges
    Switch: disable overscroll
    Switch: pull to refresh
  Card: user-agent
  Card: web media
    Switch: pause av when hidden
    Switch: pause while screen off
    Switch: intercom mode
  Card: orientation (no options to hide)
  Card: keyboard mode (no options to hide)

## Security ##
  Card: lock mode (no options to hide)
  Card: auto launch
    Switch: launch on boot
    Switch: set as default
  Card: return to settings
    OptionList: tap type
      Option: tap anywhere
        Field: num. of taps
        Field: detection timeout
      Option: fixed button
        Field: num. of taps
        Field: detection timeout
        OptionList: button position
          Option: top left
          Option: top right
          Option: bottom left
          Option: bottom right
        Switch: show button
      Option: corner taps
    Switch: Volume button alt.
      OptionList: volume control
        Option: normal
        Option: locked
        Option: minimum
          Field: min. vol. %
  Card: touch blocking (no options to hide)
  Card: URL filtering
    _: Filter mode setup
    Switch: Show blocked notification
  Card lock screen controls:
    Switch: enable (always show)
      Switch: wifi
      Switch: bluetooth
      Switch: emergency call
      Switch: audio controls
      Switch: flashlight
      Switch: brightness control
      Switch: rotation lock

## General tab ##
  ### Media ###
    Card: playlist
      Upload: pick from device
      Button: add URL
    Card: playback
      Switch: auto
      Switch: loop
      Switch: shuffle
      Switch: mute videos
      Switch: play from device (offline)
      Switch: unattended playback
      Field: default image duration
    Card: display
      OptionList: contain/cover/fill
      Field: background color
      Switch: crossfade transition
        Field: duration
  ### App ###
    Card: display mode select
    #### Single ####
      Card: application (no options to hide)
      Card: additional apps (no options to hide)
    #### Multi ####
      Card: applications (no options to hide)
      Card: multi-app appearance
        OptionList: background colors
        Field: custom color
        Switch: show heading
          Field: heading text
        Switch: show logo
          Upload: logo select

// TODO: hide tab if not enabled?
## Dashboard tab ##
  Card: icon size (no options to hide)
  Card: tile pages
    Switch: auto-hide nav bar
      Slider: hide after seconds
    Switch: swipe between tiles
    Switch: keep tiles loaded
  Card: start on (no options to hide)
  Card: dashboard tiles (no options to hide)
*/
