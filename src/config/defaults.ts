// Default settings interface to replace hard-coded settings values in StorageService and components
import { ManagedApp } from '../types/managedApps';
import { BlockingRegion } from '../types/blockingOverlay';
import { ScreenScheduleRule } from '../types/screenScheduler';
import { DashboardTile, DashboardIconSize, DEFAULT_DASHBOARD_ICON_SIZE } from '../types/dashboard';
import { MediaItem, MediaFitMode } from '../types/mediaPlayer';
// import { defaultMediaCacheEnabled, defaultMediaUnattended } from '../utils/MediaCache';
import { SupportedLanguage } from '../i18n'


// TODO: make sure applied when reset settings

export interface Settings {
  initialPin: string; // Not in KEYS; used in PinScreen.tsx (hard coded '1234')
  initialLanguage: SupportedLanguage; // Not in KEYS; used in SettingsScreenNew.tsx
  defaultTab: 'general' | 'dashboard' | 'display' | 'security' | 'advanced'; // Not in KEYS; used in SettingsScreenNew

  url: string | null; // KEYS.URL
  pin: string | null; // KEYS.PIN
  autoReload: boolean; // KEYS.AUTO_RELOAD
  hideErrorUrl: boolean; // KEYS.HIDE_ERROR_URL
  alwaysLoadFromNetwork: boolean; // KEYS.ALWAYS_LOAD_FROM_NETWORK
  kioskEnabled: boolean; // KEYS.KIOSK_ENABLED
  autoLaunch: boolean; // KEYS.AUTO_LAUNCH
  screenLockCompat: boolean; // KEYS.SCREEN_LOCK_COMPAT
  allowRemoteScreenshot: boolean; // KEYS.ALLOW_REMOTE_SCREENSHOT
  allowHardwareScreenshot: boolean; // KEYS.ALLOW_HARDWARE_SCREENSHOT
  allowNfcTags: boolean; // KEYS.ALLOW_NFC_TAGS
  allowUsbDebugDialog: boolean; // KEYS.ALLOW_USB_DEBUG_DIALOG
  defaultLauncher: boolean; // KEYS.DEFAULT_LAUNCHER
  intercomMode: boolean; // KEYS.INTERCOM_MODE
  screensaverEnabled: boolean; // KEYS.SCREENSAVER_ENABLED
  screensaverInactivityEnabled: boolean; // KEYS.SCREENSAVER_INACTIVITY_ENABLED
  screensaverInactivityDelay: number; // KEYS.SCREENSAVER_INACTIVITY_DELAY
  screensaverMotionEnabled: boolean; // KEYS.SCREENSAVER_MOTION_ENABLED
  screensaverMotionSensitivity: 'low' | 'medium' | 'high'; // KEYS.SCREENSAVER_MOTION_SENSITIVITY
  screensaverMotionDelay: number; // KEYS.SCREENSAVER_MOTION_DELAY
  screensaverProximityEnabled: boolean; // KEYS.SCREENSAVER_PROXIMITY_ENABLED
  screensaverMotionRequireFace: boolean; // KEYS.SCREENSAVER_MOTION_REQUIRE_FACE
  screensaverBrightness: number; // KEYS.SCREENSAVER_BRIGHTNESS
  screensaverType: 'dim' | 'url' | 'video'; // KEYS.SCREENSAVER_TYPE
  screensaverUrl: string; // KEYS.SCREENSAVER_URL
  screensaverVideoItems: MediaItem[]; // KEYS.SCREENSAVER_VIDEO_ITEMS
  screensaverVideoLoop: boolean; // KEYS.SCREENSAVER_VIDEO_LOOP
  screensaverKeepExternalApp: boolean; // KEYS.SCREENSAVER_KEEP_EXTERNAL_APP
  screensaverFadeSeconds: number; // KEYS.SCREENSAVER_FADE_SECONDS
  defaultBrightness: number; // KEYS.DEFAULT_BRIGHTNESS
  displayMode: 'webview' | 'external_app' | 'media_player'; // KEYS.DISPLAY_MODE
  externalAppPackage: string | null; // KEYS.EXTERNAL_APP_PACKAGE
  externalAppMode: 'single' | 'multi'; // KEYS.EXTERNAL_APP_MODE
  // KEYS.MULTI_APP_APPEARANCE: StorageService getter does straight getItem() call to AsyncStorage, no fallback
  autoRelaunchApp: boolean; // KEYS.AUTO_RELAUNCH_APP
  overlayButtonVisible: boolean; // KEYS.OVERLAY_BUTTON_VISIBLE
  overlayButtonPosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; // KEYS.OVERLAY_BUTTON_POSITION
  pinMaxAttempts: number; // KEYS.PIN_MAX_ATTEMPTS
  statusBarEnabled: boolean; // KEYS.STATUS_BAR_ENABLED
  statusBarOnOverlay: boolean; // KEYS.STATUS_BAR_ON_OVERLAY
  statusBarOnReturn: boolean; // KEYS.STATUS_BAR_ON_RETURN
  statusBarShowBattery: boolean; // KEYS.STATUS_BAR_SHOW_BATTERY
  statusBarShowWifi: boolean; // KEYS.STATUS_BAR_SHOW_WIFI
  statusBarShowBluetooth: boolean; // KEYS.STATUS_BAR_SHOW_BLUETOOTH
  statusBarShowVolume: boolean; // KEYS.STATUS_BAR_SHOW_VOLUME
  statusBarShowTime: boolean; // KEYS.STATUS_BAR_SHOW_TIME
  statusBarTheme: 'dark' | 'light'; // KEYS.STATUS_BAR_THEME
  language: string | null; // KEYS.LANGUAGE
  externalAppTestMode: boolean; // KEYS.EXTERNAL_APP_TEST_MODE
  backButtonMode: 'test' | 'timer' | 'immediate'; // KEYS.BACK_BUTTON_MODE; no explicit check for 'immediate' in KioskScreen.tsx
  backButtonTimerDelay: number; // KEYS.BACK_BUTTON_TIMER_DELAY
  keyboardMode: 'default' | 'force_numeric' | 'smart'; // KEYS.KEYBOARD_MODE
  screenOrientation: 'auto' | 'portrait' | 'landscape' | 'reverse_portrait' | 'reverse_landscape'; // KEYS.SCREEN_ORIENTATION
  // PIN Mode
  pinMode: 'numeric' | 'alphanumeric'; // KEYS.PIN_MODE
  // URL Rotation
  urlRotationEnabled: boolean; // KEYS.URL_ROTATION_ENABLED
  urlRotationList: string[]; // KEYS.URL_ROTATION_LIST
  urlRotationInterval: number; // KEYS.URL_ROTATION_INTERVAL
  urlRotationPauseOnTouch: boolean; // KEYS.URL_ROTATION_PAUSE_ON_TOUCH
  urlRotationResumeDelay: number; // KEYS.URL_ROTATION_RESUME_DELAY
  // URL Planner
  urlPlannerEnabled: boolean; // KEYS.URL_PLANNER_ENABLED
  urlPlannerEvents: any[]; // KEYS.URL_PLANNER_EVENTS
  // REST API (Home Assistant integration)
  restApiEnabled: boolean; // KEYS.REST_API_ENABLED
  restApiPort: number; // KEYS.REST_API_PORT
  restApiKey: string; // KEYS.REST_API_KEY
  restApiAllowControl: boolean; // KEYS.REST_API_ALLOW_CONTROL
  // Live MJPEG camera stream (GET /api/camera/stream)
  cameraStreamEnabled: boolean; // KEYS.CAMERA_STREAM_ENABLED
  cameraStreamCamera: 'front' | 'back'; // KEYS.CAMERA_STREAM_CAMERA
  cameraStreamFps: number; // KEYS.CAMERA_STREAM_FPS
  cameraStreamQuality: number; // KEYS.CAMERA_STREAM_QUALITY
  cameraStreamWidth: number; // KEYS.CAMERA_STREAM_WIDTH
  cameraStreamRotate: number; // KEYS.CAMERA_STREAM_ROTATE
  // Power Button setting
  allowPowerButton: boolean; // KEYS.ALLOW_POWER_BUTTON
  // Block factory reset in system Settings (Device Owner user restriction) (#201)
  blockFactoryReset: boolean; // KEYS.BLOCK_FACTORY_RESET
  // Notifications (NFC support)
  allowNotifications: boolean; // KEYS.ALLOW_NOTIFICATIONS
  // Allow System Info (audio fix for Samsung in lock mode)
  allowSystemInfo: boolean; // KEYS.ALLOW_SYSTEM_INFO
  // Return to Settings
  returnTapCount: number; // KEYS.RETURN_TAP_COUNT
  returnTapTimeout: number; // KEYS.RETURN_TAP_TIMEOUT
  returnMode: 'tap_anywhere' | 'button' | 'corner_sequence'; // KEYS.RETURN_MODE
  returnButtonPosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; // KEYS.RETURN_BUTTON_POSITION
  volumeUp5tapEnabled: boolean; // KEYS.VOLUME_UP_5TAP_ENABLED
  volumeControlMode: 'normal' | 'locked' | 'minimum'; // KEYS.VOLUME_CONTROL_MODE
  volumeMinimumPercent: number; // KEYS.VOLUME_MINIMUM_PERCENT
  // Blocking Overlays
  blockingOverlaysEnabled: boolean; // KEYS.BLOCKING_OVERLAYS_ENABLED
  blockingOverlaysRegions: BlockingRegion[]; // KEYS.BLOCKING_OVERLAYS_REGIONS
  // Camera preference for motion detection
  motionCameraPosition: 'front' | 'back'; // KEYS.MOTION_CAMERA_POSITION
  // WebView Back Button
  webviewBackButtonEnabled: boolean; // KEYS.WEBVIEW_BACK_BUTTON_ENABLED
  webviewBackButtonXPercent: number; // KEYS.WEBVIEW_BACK_BUTTON_X_PERCENT
  webviewBackButtonYPercent: number; // KEYS.WEBVIEW_BACK_BUTTON_Y_PERCENT
  // Restart Button (WebView reload via long-press, top-right)
  restartButtonEnabled: boolean; // KEYS.RESTART_BUTTON_ENABLED
  restartButtonLongPressSeconds: number; // KEYS.RESTART_BUTTON_LONG_PRESS_SECONDS
  // WebView elastic stretch at the edges of the page (#233)
  disableOverscroll: boolean; // KEYS.DISABLE_OVERSCROLL
  // Drag down from the top of the page to reload it, as in a browser
  pullToRefresh: boolean; // KEYS.PULL_TO_REFRESH
  // Floating "Reset session" button: wipes cookies and web storage, back to the start URL (#156)
  sessionResetButtonEnabled: boolean; // KEYS.SESSION_RESET_BUTTON_ENABLED
  // Auto-Brightness
  autoBrightnessEnabled: boolean; // KEYS.AUTO_BRIGHTNESS_ENABLED
  autoBrightnessMin: number; /// KEYS.AUTO_BRIGHTNESS_MIN
  autoBrightnessMax: number; // KEYS.AUTO_BRIGHTNESS_MAX
  autoBrightnessOffset: number; // KEYS.AUTO_BRIGHTNESS_OFFSET
  autoBrightnessUpdateInterval: number; // KEYS.AUTO_BRIGHTNESS_UPDATE_INTERVAL
  autoBrightnessSavedManual: number | null; // KEYS.AUTO_BRIGHTNESS_SAVED_MANUAL
  // Brightness Management (allow system to manage)
  brightnessManagementEnabled: boolean; // KEYS.BRIGHTNESS_MANAGEMENT_ENABLED
  // Screen Sleep Scheduler
  screenSchedulerEnabled: boolean; // KEYS.SCREEN_SCHEDULER_ENABLED
  screenSchedulerRules: ScreenScheduleRule[]; // KEYS.SCREEN_SCHEDULER_RULES
  screenSchedulerWakeOnTouch: boolean; // KEYS.SCREEN_SCHEDULER_WAKE_ON_TOUCH
  // Keep Screen On (FLAG_KEEP_SCREEN_ON)
  keepScreenOn: boolean; // KEYS.KEEP_SCREEN_ON
  // Auto Wake on Screen Off
  autoWakeOnScreenOff: boolean; // KEYS.AUTO_WAKE_ON_SCREEN_OFF
  // Inactivity Return to Home
  inactivityReturnEnabled: boolean; // KEYS.INACTIVITY_RETURN_ENABLED
  inactivityReturnDelay: number; // KEYS.INACTIVITY_RETURN_DELAY
  inactivityReturnResetOnNav: boolean; // KEYS.INACTIVITY_RETURN_RESET_ON_NAV
  inactivityReturnClearCache: boolean; // KEYS.INACTIVITY_RETURN_CLEAR_CACHE
  inactivityReturnScrollTop: boolean; // KEYS.INACTIVITY_RETURN_SCROLL_TOP
  // URL Filtering (Blacklist/Whitelist)
  urlFilterEnabled: boolean; // KEYS.URL_FILTER_ENABLED
  urlFilterMode: 'blacklist' | 'whitelist'; // KEYS.URL_FILTER_MODE
  urlFilterList: string[]; // KEYS.URL_FILTER_LIST
  urlFilterShowFeedback: boolean; // KEYS.URL_FILTER_SHOW_FEEDBACK
  // PDF Viewer
  pdfViewerEnabled: boolean; // KEYS.PDF_VIEWER_ENABLED
  // Printing
  windowPrintEnabled: boolean; // KEYS.WINDOW_PRINT_ENABLED
  printPaperSize: string; // KEYS.PRINT_PAPER_SIZE; no restriction on values
  // Silent Print: window.FreeKiosk.silentPrinter drives an ESC/POS printer, independent of window.print()
  silentPrintEnabled: boolean; // KEYS.SILENT_PRINT_ENABLED
  // window.print() (and a same-origin frame's print()) goes to the silent printer instead of the dialog
  silentPrintWindowPrint: boolean; // KEYS.SILENT_PRINT_WINDOW_PRINT
  // Origins allowed to use Silent Print (JSON): null = any page, [] = none
  printOrigins: string[] | null; // KEYS.PRINT_ORIGINS
  escPosWidthDots: number; // KEYS.ESC_POS_WIDTH_DOTS
  escPosCut: boolean; // KEYS.ESC_POS_CUT
  escPosFeedLines: number; // KEYS.ESC_POS_FEED_LINES
  // WebView Zoom Level
  webviewZoomLevel: number; // KEYS.WEBVIEW_ZOOM_LEVEL
  // WebView Zoom Mode ('standard' = CSS zoom | 'fit' = viewport reflow, #188)
  webviewZoomMode: 'standard' | 'fit'; // KEYS.WEBVIEW_ZOOM_MODE; getWebviewZoomMode() can return any string, but these are the only two known modes
  disableUserZoom: boolean; // KEYS.DISABLE_USER_ZOOM
  // Custom User Agent
  customUserAgent: string; // KEYS.CUSTOM_USER_AGENT
  // #177 — Pause WebView audio/video when the page is hidden (screensaver / screen off / background)
  pauseWebMediaWhenHidden: boolean; // KEYS.PAUSE_WEB_MEDIA_WHEN_HIDDEN
  pausePageWhenScreenOff: boolean; // KEYS.PAUSE_PAGE_WHEN_SCREEN_OFF // #215
  // MQTT (Home Assistant integration)
  mqttEnabled: boolean; // KEYS.MQTT_ENABLED
  mqttBrokerUrl: string; // KEYS.MQTT_BROKER_URL
  mqttPort: number; // KEYS.MQTT_PORT
  mqttUsername: string; // KEYS.MQTT_USERNAME
  mqttClientId: string; // KEYS.MQTT_CLIENT_ID
  mqttBaseTopic: string; // KEYS.MQTT_BASE_TOPIC
  mqttDiscoveryPrefix: string; // KEYS.MQTT_DISCOVERY_PREFIX
  mqttStatusInterval: number; // KEYS.MQTT_STATUS_INTERVAL
  mqttAllowControl: boolean; // KEYS.MQTT_ALLOW_CONTROL
  mqttDeviceName: string; // KEYS.MQTT_DEVICE_NAME
  mqttMotionAlwaysOn: boolean; // KEYS.MQTT_MOTION_ALWAYS_ON
  // MQTT image publishing (screenshot / camera snapshots)
  mqttScreenshotEnabled: boolean; // KEYS.MQTT_SCREENSHOT_ENABLED
  mqttScreenshotAuto: boolean; // KEYS.MQTT_SCREENSHOT_AUTO
  mqttScreenshotInterval: number; // KEYS.MQTT_SCREENSHOT_INTERVAL
  mqttScreenshotQuality: number; // KEYS.MQTT_SCREENSHOT_QUALITY
  mqttScreenshotMaxWidth: number; // KEYS.MQTT_SCREENSHOT_MAX_WIDTH
  mqttCameraEnabled: boolean; // KEYS.MQTT_CAMERA_ENABLED
  mqttCameraAuto: boolean; // KEYS.MQTT_CAMERA_AUTO
  mqttCameraInterval: number; // KEYS.MQTT_CAMERA_INTERVAL
  mqttCameraQuality: number; // KEYS.MQTT_CAMERA_QUALITY
  // Beta Updates
  betaUpdatesEnabled: boolean; // KEYS.BETA_UPDATES_ENABLED
  // Managed Apps (multi-app mode, background apps, accessibility whitelist)
  managedApps: ManagedApp[]; // KEYS.MANAGED_APPS
  // Media Player
  mediaPlayerItems: MediaItem[]; // KEYS.MEDIA_PLAYER_ITEMS
  mediaPlayerAutoplay: boolean; // KEYS.MEDIA_PLAYER_AUTOPLAY
  mediaPlayerLoop: boolean; // KEYS.MEDIA_PLAYER_LOOP
  mediaPlayerShuffle: boolean; // KEYS.MEDIA_PLAYER_SHUFFLE
  mediaPlayerImageDuration: number; // KEYS.MEDIA_PLAYER_IMAGE_DURATION
  mediaPlayerShowControls: boolean; // KEYS.MEDIA_PLAYER_SHOW_CONTROLS
  mediaPlayerFitMode: MediaFitMode; // KEYS.MEDIA_PLAYER_FIT_MODE
  mediaPlayerBgColor: string; // KEYS.MEDIA_PLAYER_BG_COLOR
  mediaPlayerTransition: boolean; // KEYS.MEDIA_PLAYER_TRANSITION
  mediaPlayerTransitionDuration: number; // KEYS.MEDIA_PLAYER_TRANSITION_DURATION
  mediaPlayerMute: boolean; // KEYS.MEDIA_PLAYER_MUTE
  // KEYS.MEDIA_PLAYER_CACHE; defaultMediaCacheEnabled()
  // KEYS.MEDIA_PLAYER_UNATTENDED; defaultMediaUnattended()
  // KEYS.MEDIA_PLAYER_CACHE_LIMIT_MB: no StorageService getter or setter
  // Legacy screensaver keys for backward compatibility
  screensaverDelay: number; // KEYS.SCREENSAVER_DELAY
  motionDetectionEnabled: boolean; // KEYS.MOTION_DETECTION_ENABLED
  motionSensitivity: 'low' | 'medium' | 'high'; // KEYS.MOTION_SENSITIVITY
  motionDelay: number; // KEYS.MOTION_DELAY
  // Dashboard
  dashboardModeEnabled: boolean; // KEYS.DASHBOARD_MODE_ENABLED
  dashboardTiles: DashboardTile[]; // KEYS.DASHBOARD_TILES
  dashboardIconSize: DashboardIconSize; // KEYS.DASHBOARD_ICON_SIZE
  dashboardNavAutoHide: boolean; // KEYS.DASHBOARD_NAV_AUTO_HIDE
  dashboardNavAutoHideSeconds: number; // KEYS.DASHBOARD_NAV_AUTO_HIDE_SECONDS
  dashboardSwipeBetweenTiles: boolean; // KEYS.DASHBOARD_SWIPE_BETWEEN_TILES
  dashboardKeepTilesLoaded: boolean; // KEYS.DASHBOARD_KEEP_TILES_LOADED
  // Tile the kiosk opens on instead of the grid ('' = the grid)
  dashboardStartTile: string; // KEYS.DASHBOARD_START_TILE
  // Lock Screen Controls
  lockscreenControlsEnabled: boolean; // KEYS.LOCKSCREEN_CONTROLS_ENABLED
  lockscreenWifiEnabled: boolean; // KEYS.LOCKSCREEN_WIFI_ENABLED
  lockscreenBluetoothEnabled: boolean; // KEYS.LOCKSCREEN_BLUETOOTH_ENABLED
  lockscreenEmergencyCallEnabled: boolean; // KEYS.LOCKSCREEN_EMERGENCY_CALL_ENABLED
  lockscreenAudioEnabled: boolean; // KEYS.LOCKSCREEN_AUDIO_ENABLED
  lockscreenFlashlightEnabled: boolean; // KEYS.LOCKSCREEN_FLASHLIGHT_ENABLED
  lockscreenBrightnessEnabled: boolean; // KEYS.LOCKSCREEN_BRIGHTNESS_ENABLED
  lockscreenRotationLockEnabled: boolean; // KEYS.LOCKSCREEN_ROTATION_LOCK_ENABLED
  // HTTP Basic Auth
  httpBasicAuthUsername: string; // KEYS.HTTP_BASIC_AUTH_USERNAME
  httpBasicAuthPassword: string; // NOTE: setting this is a bad idea
  // Cloud sync metadata (local tracking only, never synced)
  configUpdatedAt: string | null; // KEYS.CONFIG_UPDATED_AT
  configVersion: number; // KEYS.CONFIG_VERSION
  lastSentConfigHash: string | null; // KEYS.LAST_SENT_CONFIG_HASH
  // KEYS.RAW_CLOUD_CONFIG: no StorageService getter
  cloudPendingReports: unknown[]; // KEYS.CLOUD_PENDING_REPORTS
  cloudInflightCommand: Record<string, unknown> | null; // KEYS.CLOUD_INFLIGHT_COMMAND
  // KEYS.CLOUD_ENROLLED: no StorageService getter, only setter
  cloudPromoDismissed: boolean; // KEYS.CLOUD_PROMO_DISMISSED
};

// Sorted in order of appearance in menu
export const DEFAULT_SETTINGS: Settings = {
  initialPin: '1234', // Not used in StorageService; PinScreen.tsx was hard-coded '1234'
  initialLanguage: 'en', // Not used in StorageService; SettingsScreenNew.tsx was hard-coded 'en'
  defaultTab: 'general', // Not used in StorageService; SettingsScreenNew.tsx was hard-coded 'general'

  /* General Tab */ 

  displayMode: 'webview', // 'webview' | 'external_app' | 'media_player'

  /** WebView exclusive options **/
  // Dashboard
  dashboardModeEnabled: false, 
  dashboardTiles: [], 
  dashboardIconSize: DEFAULT_DASHBOARD_ICON_SIZE, 
  dashboardNavAutoHide: false, 
  dashboardNavAutoHideSeconds: 4, 
  dashboardSwipeBetweenTiles: false, 
  dashboardKeepTilesLoaded: false, 
  dashboardStartTile: '', // Tile the kiosk opens on instead of the grid ('': the grid)
  // URL
  url: null, // string | null
  // HTTP Basic Auth
  httpBasicAuthUsername: '',
  httpBasicAuthPassword: '', // NOTE: setting this is a bad idea
  // URL Rotation
  urlRotationEnabled: false, 
  urlRotationList: [], 
  urlRotationInterval: 30, // seconds
  urlRotationPauseOnTouch: false, 
  urlRotationResumeDelay: 60, // seconds
  // URL Planner
  urlPlannerEnabled: false, 
  urlPlannerEvents: [], 
  // Inactivity Return to Home
  inactivityReturnEnabled: false, 
  inactivityReturnDelay: 60, // seconds
  inactivityReturnResetOnNav: true, 
  inactivityReturnClearCache: false, 
  inactivityReturnScrollTop: true, 
  // Auto reload WebView on error
  autoReload: false, 
  hideErrorUrl: false, 
  alwaysLoadFromNetwork: false,
  // PDF Viewer
  pdfViewerEnabled: false, 
  // Printing
  windowPrintEnabled: false, 
  printPaperSize: 'A4', // no apparent restriction; app currently displays: A4, A5, A3, Letter, and Legal
  // Silent Print
  silentPrintEnabled: false, 
  silentPrintWindowPrint: false, 
  // Origins allowed to use Silent Print (JSON): null: any page, []: none
  printOrigins: null, // string[] | null
  escPosWidthDots: 384, 
  escPosCut: false, 
  escPosFeedLines: 0, 
  // WebView Back Button
  webviewBackButtonEnabled: false, 
  webviewBackButtonXPercent: 2, 
  webviewBackButtonYPercent: 10, 
  // Restart Button (WebView reload via long-press, top-right)
  restartButtonEnabled: false, 
  restartButtonLongPressSeconds: 5, 
  // Floating "Reset session" button: wipes cookies and web storage, back to the start URL (#156)
  sessionResetButtonEnabled: false, 
  
  /** Media exclusive options **/
  mediaPlayerItems: [], 
  mediaPlayerAutoplay: true, 
  mediaPlayerLoop: true, 
  mediaPlayerShuffle: false, 
  mediaPlayerImageDuration: 10, // seconds
  mediaPlayerShowControls: false, 
  mediaPlayerFitMode: 'contain', 
  mediaPlayerBgColor: '#000000', 
  mediaPlayerTransition: true, 
  mediaPlayerTransitionDuration: 500, // milliseconds
  mediaPlayerMute: false, 
  // KEYS.MEDIA_PLAYER_CACHE; defaultMediaCacheEnabled()
  // KEYS.MEDIA_PLAYER_UNATTENDED; defaultMediaUnattended()
  // KEYS.MEDIA_PLAYER_CACHE_LIMIT_MB; no StorageService getter

  /** App exclusive options **/
  externalAppMode: 'single',  // 'single' | 'multi'
  // Single mode
  externalAppPackage: null, // string | null
  // Multi mode
  // see "managedApps" below
  // KEYS.MULTI_APP_APPEARANCE: StorageService getter does straight getItem() call to AsyncStorage, no fallback

  /** Common options **/
  // Password
  pin: null,  // string | null
  pinMode: 'numeric', // 'numeric' | 'alphanumeric'
  pinMaxAttempts: 5, 
  // Language
  language: null, 


  /* Dashboard tab */


  /* Display Tab */

  // Brightness Management (Brightness Control)
  brightnessManagementEnabled: true, 
  // Manual Brightness
  defaultBrightness: 0.5, 
  // Auto-Brightness
  autoBrightnessEnabled: false, 
  autoBrightnessMin: 0.1, // percentage
  autoBrightnessMax: 1.0, // percentage
  autoBrightnessOffset: 0.0, // lux?
  autoBrightnessUpdateInterval: 1000, 
  autoBrightnessSavedManual: null, // Set to 0.5 in case auto brightness is enabled by default? Don't know if it would otherwise fall back to defaultBrightness
  // Keep Screen On
  keepScreenOn: true,
  autoWakeOnScreenOff: false, 
  // Screensaver
  screensaverEnabled: false, 
  screensaverInactivityEnabled: true, 
  // NOTE: ternary in StorageService.getScreensaverInactivityDelay() returned 60000, but catch block returned 600000,
  //       kept 60000 and updated catch block to match StorageService.exportConfig()
  screensaverInactivityDelay: 600000, // milliseconds
  screensaverMotionEnabled: false, 
  screensaverMotionSensitivity: 'medium', // 'low' | 'medium' | 'high'
  screensaverMotionDelay: 30000, // milliseconds
  screensaverProximityEnabled: false, 
  screensaverMotionRequireFace: false, 
  screensaverBrightness: 0, 
  screensaverType: 'dim', // 'dim' | 'url' | 'video'
  screensaverUrl: '', 
  screensaverVideoItems: [], // unknown[]
  screensaverVideoLoop: true, 
  screensaverKeepExternalApp: false, 
  screensaverFadeSeconds: 0, // seconds
  // Legacy screensaver keys for backward compatibility
  // NOTE: ternary in StorageService.getScreensaverDelay() returned 60000, but catch block returned 600000,
  //       kept 60000 and updated catch block to match StorageService.exportConfig()
  screensaverDelay: 60000, // milliseconds
  motionDetectionEnabled: false, 
  motionSensitivity: 'medium', // 'low' | 'medium' | 'high'
  motionDelay: 30000, // milliseconds
  motionCameraPosition: 'front', // 'front' | 'back'
  // Screen Sleep Scheduler
  screenSchedulerEnabled: false, 
  screenSchedulerRules: [], 
  screenSchedulerWakeOnTouch: true, 
  // Status Bar
  statusBarEnabled: false, 
  statusBarOnOverlay: true, 
  statusBarOnReturn: true, 
  statusBarShowBattery: true, 
  statusBarShowWifi: true, 
  statusBarShowBluetooth: true, 
  statusBarShowVolume: true, 
  statusBarShowTime: true, 
  statusBarTheme: 'dark', // 'dark' | 'light'
  externalAppTestMode: true, 
  // WebView Zoom
  webviewZoomLevel: 100, 
  webviewZoomMode: 'standard', // 'standard' | 'fit'
  disableUserZoom: false, 
  // Webpage Edges
  disableOverscroll: false, 
  pullToRefresh: false, 
  // Custom User Agent
  customUserAgent: '',
  // Web Media
  pauseWebMediaWhenHidden: true, 
  pausePageWhenScreenOff: false,
  intercomMode: false, 
  // Screen Orientation
  screenOrientation: 'auto', // 'auto' | 'portrait' | 'landscape' | 'reverse_portrait' | 'reverse_landscape'
  // Keyboard Mode
  keyboardMode: 'default', // 'default' | 'force_numeric' | 'smart'


  /* Security Tab */

  // Lock Mode
  kioskEnabled: false,
  // Auto Launch
  autoLaunch: false, 
  defaultLauncher: false, 
  autoRelaunchApp: true,
  // Return to Settings
  returnTapCount: 5, 
  returnTapTimeout: 1500, 
  returnMode: 'tap_anywhere',  // 'tap_anywhere' | 'button' | 'corner_sequence'
  returnButtonPosition: 'bottom-right',  // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  volumeUp5tapEnabled: true,
  volumeControlMode: 'normal',  // 'normal' | 'locked' | 'minimum'
  volumeMinimumPercent: 20, 
  // Blocking Overlays
  blockingOverlaysEnabled: false, 
  blockingOverlaysRegions: [], 
  overlayButtonVisible: false, 
  overlayButtonPosition: 'bottom-right', // 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  // URL Filtering (Blacklist/Whitelist)
  urlFilterEnabled: false, 
  urlFilterMode: 'blacklist',  // 'blacklist' | 'whitelist'
  urlFilterList: [], 
  urlFilterShowFeedback: false, 
  // Lock Screen Controls
  lockscreenControlsEnabled: false, 
  lockscreenWifiEnabled: false, 
  lockscreenBluetoothEnabled: false, 
  lockscreenEmergencyCallEnabled: false, 
  lockscreenAudioEnabled: false, 
  lockscreenFlashlightEnabled: false, 
  lockscreenBrightnessEnabled: false, 
  lockscreenRotationLockEnabled: false, 


  /* Advanced Tab */ 

  // Cloud
  // KEYS.RAW_CLOUD_CONFIG; no StorageService getter
  cloudPendingReports: [],  // getPendingReports(), not 'getCloudPendingReports()'
  cloudInflightCommand: null, // getInflightCommand(), not 'getCloudInflightCommand()'
  // KEYS.CLOUD_ENROLLED; no StorageService getter, only setter
  cloudPromoDismissed: false, // default from catch return in isCloudPromoDismissed()
  // Beta Updates
  betaUpdatesEnabled: false, 
  // REST API (Home Assistant integration)
  restApiEnabled: false, 
  restApiPort: 8080, 
  restApiKey: '', 
  restApiAllowControl: true, 
  // Live MJPEG camera stream (GET /api/camera/stream)
  cameraStreamEnabled: false, 
  cameraStreamCamera: 'front', // 'front' | 'back'
  cameraStreamFps: 10, 
  cameraStreamQuality: 60, 
  cameraStreamWidth: 1280, 
  cameraStreamRotate: -1, 
  // MQTT (Home Assistant integration)
  mqttEnabled: false, 
  mqttBrokerUrl: '', 
  mqttPort: 1883, 
  mqttUsername: '', 
  mqttClientId: '', 
  mqttBaseTopic: 'freekiosk', 
  mqttDiscoveryPrefix: 'homeassistant', 
  mqttStatusInterval: 30, 
  mqttAllowControl: true, 
  mqttDeviceName: '', 
  mqttMotionAlwaysOn: false, 
  // MQTT image publishing (screenshot / camera snapshots)
  mqttScreenshotEnabled: false, 
  mqttScreenshotAuto: false, 
  mqttScreenshotInterval: 60, 
  mqttScreenshotQuality: 70, 
  mqttScreenshotMaxWidth: 1280, 
  mqttCameraEnabled: false, 
  mqttCameraAuto: false, 
  mqttCameraInterval: 300, 
  mqttCameraQuality: 70, 
  // Cloud sync metadata (local tracking only, never synced)
  configUpdatedAt: null, 
  configVersion: 0, 
  lastSentConfigHash: null,


  /* Other/DeviceOwner/non user-editable settings */

  managedApps: [], // Managed Apps (multi-app mode, background apps, accessibility whitelist)
  
  // KioskScreen.tsx checks backButtonMode for 'test' or 'timer', does not explicitly check for 'immediate'
  backButtonMode: 'test', // 'test' | 'timer' | 'immediate'
  backButtonTimerDelay: 10, 
  screenLockCompat: false,
  blockFactoryReset: false, 
  allowPowerButton: true, 
  allowRemoteScreenshot: false, 
  allowHardwareScreenshot: false, 
  allowNfcTags: false, 
  allowUsbDebugDialog: false,
  allowNotifications: false,
  allowSystemInfo: false, 
}

// For hiding components/cards in settings menus
// NOTE: not for use in states; these are constants that will permanently hide settings menu options
export interface SettingsVisibility {
  // Tabs
  tabGeneral: boolean;
  tabDashboard: boolean;
  tabDisplay: boolean;
  tabSecurity: boolean;
  tabAdvanced: boolean;
}

export const SETTINGS_VISIBILITY_CONFIG: SettingsVisibility = {
  // Tabs
  tabGeneral: true,
  tabDashboard: true,
  tabDisplay: true,
  tabSecurity: true,
  tabAdvanced: true,
}

// settings menu heirarchy
// TODO: figure out device owner options
/*
## General tab ##
  Card: display mode select
  ### Website ###
    Card: url to display
      Switch: dashboard enable (show/hide settings in dashboard tab)
      Field: url
      Upload: local html upload field
    Card: website auth
      Field: username
      Field: (new) always show password field
    Card: url rotation
      Switch: enable rotation (brings up subsequent options)
        List: added urls
        Field: add url
        Field: interval
        Text: pause while in use
          Field: resume after pause
    Card: url planner (no options to hide)
    Card: inactivity return
      Switch: enable
      Field: timeout
      Switch: reset timer on load
      Switch: clear cache on return
      Switch: scroll to top on start page
    Card: auto reload
      Switch: reload on error
      Switch: hide URL on error screen
      Switch: always load from network
    Card: PDF viewer (no options to hide)
    Card: Printing
      Switch: enable window
        OptionList: default paper size
          Option: A4
          Option: A5
          Option: A3
          Option: Letter
          Option: Legal
      Switch: enable silent
        (do not hide printer select)
        Field: width (dots)
        Slider: feed after printing
        Switch: cut paper
        Switch: restrict by origin
          (do not hide added origins)
          Field: add origin
        (do not hide test page button)
    Card: Web nav back button (no options to hide)
    Card: restart button (no options to hide; add option for second vs millisecond?)
    Card: session reset (no options to hide)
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
  ### Common/all three options ###
    Card: password (app password)
      Switch: numeric/alphanumeric
      Field: set pin/pw
      Field: max attempts
    Card: background apps (no options to hide)
    Card: language (no options to hide)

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

## Display tab ##
  Card: brightness control (no options to hide)
  Card: manual brightness (no options to hide)
  Card: auto-brightness (no options to hide; keep all sub-options when enabled)
  Card: screen on
    Switch: keep screen on
    Switch: auto wake on off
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

## Advanced ##
Card: cloud management (no options to hide)
Card: updates (no options to hide)
Card: accepted SSL (no options to hide)
Card: trusted certs (no options to hide)
Card: REST (TODO: later)
Card: MQTT (TODO: later)
Card: accessibility service
Card: backup & restore
Card: android system settings
  Button: access settings
  Button: wifi
  Button: sound
  Button: display
  Button: bluetooth
  Button: date & time
  Button: apps
Card: reset all settings
*/
