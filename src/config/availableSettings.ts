
// optional hide settings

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
