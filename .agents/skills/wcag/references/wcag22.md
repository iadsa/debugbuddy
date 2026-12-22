# WCAG 2.2 Success Criteria (normative text)

Source: W3C Recommendation "Web Content Accessibility Guidelines (WCAG) 2.2"
(https://www.w3.org/TR/WCAG22/), extracted from the w3c/wcag repository main branch
(commit d319a6c, 2026-12-20). Contains all 4 principles, 13 guidelines and 87 success
criteria (levels A, AA, AAA). Links point to the official Understanding and Quick Reference pages.

## 1. Perceivable

### Guideline 1.1 Text Alternatives

### Success Criterion 1.1.1 Non-text Content

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#non-text-content)

**(Level A)**
All non-text content that is presented to the user has a text alternative that serves the equivalent purpose, except for the situations listed below.
**Controls, Input**
If non-text content is a control or accepts user input, then it has a name that describes its purpose. (Refer to Success Criterion 4.1.2 for additional requirements for controls and content that accepts user input.)
**Time-Based Media**
If non-text content is time-based media, then text alternatives at least provide descriptive identification of the non-text content. (Refer to Guideline 1.2 for additional requirements for media.)
**Test**
If non-text content is a test or exercise that would be invalid if presented in text, then text alternatives at least provide descriptive identification of the non-text content.
**Sensory**
If non-text content is primarily intended to create a specific sensory experience, then text alternatives at least provide descriptive identification of the non-text content.
**CAPTCHA**
If the purpose of non-text content is to confirm that content is being accessed by a person rather than a computer, then text alternatives that identify and describe the purpose of the non-text content are provided, and alternative forms of CAPTCHA using output modes for different types of sensory perception are provided to accommodate different disabilities.
**Decoration, Formatting, Invisible**
If non-text content is pure decoration, is used only for visual formatting, or is not presented to users, then it is implemented in a way that it can be ignored by assistive technology.

### Guideline 1.2 Time-based Media

### Success Criterion 1.2.1 Audio-only and Video-only (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#audio-only-and-video-only-prerecorded)

**(Level A)**
For prerecorded audio-only and prerecorded video-only media, the following are true, except when the audio or video is a media alternative for text and is clearly labeled as such:
**Prerecorded Audio-only**
An alternative for time-based media is provided that presents equivalent information for prerecorded audio-only content.
**Prerecorded Video-only**
Either an alternative for time-based media or an audio track is provided that presents equivalent information for prerecorded video-only content.

### Success Criterion 1.2.2 Captions (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#captions-prerecorded)

**(Level A)**
Captions are provided for all prerecorded audio content in synchronized media, except when the media is a media alternative for text and is clearly labeled as such.

### Success Criterion 1.2.3 Audio Description or Media Alternative (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-or-media-alternative-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#audio-description-or-media-alternative-prerecorded)

**(Level A)**
An alternative for time-based media or audio description of the prerecorded video content is provided for synchronized media, except when the media is a media alternative for text and is clearly labeled as such.

### Success Criterion 1.2.4 Captions (Live)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/captions-live.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#captions-live)

**(Level AA)**
Captions are provided for all live audio content in synchronized media.

### Success Criterion 1.2.5 Audio Description (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/audio-description-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#audio-description-prerecorded)

**(Level AA)**
Audio description is provided for all prerecorded video content in synchronized media.

### Success Criterion 1.2.6 Sign Language (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/sign-language-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#sign-language-prerecorded)

**(Level AAA)**
Sign language interpretation is provided for all prerecorded audio content in synchronized media.

### Success Criterion 1.2.7 Extended Audio Description (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/extended-audio-description-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#extended-audio-description-prerecorded)

**(Level AAA)**
Where pauses in foreground audio are insufficient to allow audio descriptions to convey the sense of the video, extended audio description is provided for all prerecorded video content in synchronized media.

### Success Criterion 1.2.8 Media Alternative (Prerecorded)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/media-alternative-prerecorded.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#media-alternative-prerecorded)

**(Level AAA)**
An alternative for time-based media is provided for all prerecorded synchronized media and for all prerecorded video-only media.

### Success Criterion 1.2.9 Audio-only (Live)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-live.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#audio-only-live)

**(Level AAA)**
An alternative for time-based media that presents equivalent information for live audio-only content is provided.

### Guideline 1.3 Adaptable

### Success Criterion 1.3.1 Info and Relationships

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#info-and-relationships)

**(Level A)**
Information, structure, and relationships conveyed through presentation can be programmatically determined or are available in text.

### Success Criterion 1.3.2 Meaningful Sequence

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/meaningful-sequence.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#meaningful-sequence)

**(Level A)**
When the sequence in which content is presented affects its meaning, a correct reading sequence can be programmatically determined.

### Success Criterion 1.3.3 Sensory Characteristics

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/sensory-characteristics.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#sensory-characteristics)

**(Level A)**
Instructions provided for understanding and operating content do not rely solely on sensory characteristics of components such as shape, color, size, visual location, orientation, or sound.
Note
For requirements related to color, refer to Guideline 1.4.

### Success Criterion 1.3.4 Orientation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/orientation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#orientation)

**(Level AA)**
Content does not restrict its view and operation to a single display orientation, such as portrait or landscape, unless a specific display orientation is essential.
Note
Examples where a particular display orientation may be essential are a bank check, a piano application, slides for a projector or television, or virtual reality content where content is not necessarily restricted to landscape or portrait display orientation.

### Success Criterion 1.3.5 Identify Input Purpose

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#identify-input-purpose)

**(Level AA)**
The purpose of each input field collecting information about the user can be programmatically determined when:
- The input field serves a purpose identified in the Input Purposes for user interface components section; and
- The content is implemented using technologies with support for identifying the expected meaning for form input data.

### Success Criterion 1.3.6 Identify Purpose

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/identify-purpose.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#identify-purpose)

**(Level AAA)**
In content implemented using markup languages, the purpose of user interface components, icons, and regions can be programmatically determined.

### Guideline 1.4 Distinguishable

### Success Criterion 1.4.1 Use of Color

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#use-of-color)

**(Level A)**
Color is not used as the only visual means of conveying information, indicating an action, prompting a response, or distinguishing a visual element.
Note
This success criterion addresses color perception specifically. Other forms of perception are covered in Guideline 1.3 including programmatic access to color and other visual presentation coding.

### Success Criterion 1.4.2 Audio Control

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#audio-control)

**(Level A)**
If any audio on a web page plays automatically for more than 3 seconds, either a mechanism is available to pause or stop the audio, or a mechanism is available to control audio volume independently from the overall system volume level.
Note
Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether or not it is used to meet other success criteria) must meet this success criterion. See Conformance Requirement 5: Non-Interference.

### Success Criterion 1.4.3 Contrast (Minimum)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#contrast-minimum)

**(Level AA)**
The visual presentation of text and images of text has a contrast ratio of at least 4.5:1, except for the following:
**Large Text**
Large-scale text and images of large-scale text have a contrast ratio of at least 3:1;
**Incidental**
Text or images of text that are part of an inactive user interface component, that are pure decoration, that are not visible to anyone, or that are part of a picture that contains significant other visual content, have no contrast requirement.
**Logotypes**
Text that is part of a logo or brand name has no contrast requirement.

### Success Criterion 1.4.4 Resize Text

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#resize-text)

**(Level AA)**
Except for captions and images of text, text can be resized without assistive technology up to 200 percent without loss of content or functionality.

### Success Criterion 1.4.5 Images of Text

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#images-of-text)

**(Level AA)**
If the technologies being used can achieve the visual presentation, text is used to convey information rather than images of text except for the following:
**Customizable**
The image of text can be visually customized to the user's requirements;
**Essential**
A particular presentation of text is essential to the information being conveyed.
Note
Logotypes (text that is part of a logo or brand name) are considered essential.

### Success Criterion 1.4.6 Contrast (Enhanced)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#contrast-enhanced)

**(Level AAA)**
The visual presentation of text and images of text has a contrast ratio of at least 7:1, except for the following:
**Large Text**
Large-scale text and images of large-scale text have a contrast ratio of at least 4.5:1;
**Incidental**
Text or images of text that are part of an inactive user interface component, that are pure decoration, that are not visible to anyone, or that are part of a picture that contains significant other visual content, have no contrast requirement.
**Logotypes**
Text that is part of a logo or brand name has no contrast requirement.

### Success Criterion 1.4.7 Low or No Background Audio

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/low-or-no-background-audio.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#low-or-no-background-audio)

**(Level AAA)**
For prerecorded audio-only content that (1) contains primarily speech in the foreground, (2) is not an audio CAPTCHA or audio logo, and (3) is not vocalization intended to be primarily musical expression such as singing or rapping, at least one of the following is true:
**No Background**
The audio does not contain background sounds.
**Turn Off**
The background sounds can be turned off.
**20 dB**
The background sounds are at least 20 decibels lower than the foreground speech content, with the exception of occasional sounds that last for only one or two seconds.

### Success Criterion 1.4.8 Visual Presentation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#visual-presentation)

**(Level AAA)**
For the visual presentation of blocks of text, a mechanism is available to achieve the following:
- Foreground and background colors can be selected by the user.
- Width is no more than 80 characters or glyphs (40 if CJK).
- Text is not justified (aligned to both the left and the right margins).
- Line spacing (leading) is at least space-and-a-half within paragraphs, and paragraph spacing is at least 1.5 times larger than the line spacing.
- Text can be resized without assistive technology up to 200 percent in a way that does not require the user to scroll horizontally to read a line of text on a full-screen window.
Note 1
Content is not required to use these values. The requirement is that a mechanism is available for users to change these presentation aspects. The mechanism can be provided by the browser or other user agent. Content is not required to provide the mechanism.
Note 2
Writing systems for some languages use different presentation aspects to improve readability and legibility. If a presentation aspect in this success criterion is not used in a writing system, content in that writing system does not need to use that presentation setting and can conform without it. Authors are encouraged to follow guidance for improving readability and legibility of text in their writing system.

### Success Criterion 1.4.9 Images of Text (No Exception)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/images-of-text-no-exception.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#images-of-text-no-exception)

**(Level AAA)**
Images of text are only used for pure decoration or where a particular presentation of text is essential to the information being conveyed.
Note
Logotypes (text that is part of a logo or brand name) are considered essential.

### Success Criterion 1.4.10 Reflow

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#reflow)

**(Level AA)**
Content can be presented without loss of information or functionality, and without requiring scrolling in two dimensions for:
- Vertical scrolling content at a width equivalent to 320 CSS pixels;
- Horizontal scrolling content at a height equivalent to 256 CSS pixels.
Except for parts of the content which require two-dimensional layout for usage or meaning.
Note 1
320 CSS pixels is equivalent to a starting viewport width of 1280 CSS pixels wide at 400% zoom. For web content which is designed to scroll horizontally (e.g., with vertical text), 256 CSS pixels is equivalent to a starting viewport height of 1024 CSS pixels at 400% zoom.
Note 2
Examples of content which requires two-dimensional layout are images required for understanding (such as maps and diagrams), video, games, presentations, data tables (not individual cells), and interfaces where it is necessary to keep toolbars in view while manipulating content. It is acceptable to provide two-dimensional scrolling for such parts of the content.

### Success Criterion 1.4.11 Non-text Contrast

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#non-text-contrast)

**(Level AA)**
The visual presentation of the following have a contrast ratio of at least 3:1 against adjacent color(s):
**User Interface Components**
**Graphical Objects**

### Success Criterion 1.4.12 Text Spacing

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#text-spacing)

**(Level AA)**
In content implemented using markup languages that support the following text style properties, no loss of content or functionality occurs by setting all of the following and by changing no other style property:
- Line height (line spacing) to at least 1.5 times the font size;
- Spacing following paragraphs to at least 2 times the font size;
- Letter spacing (tracking) to at least 0.12 times the font size;
- Word spacing to at least 0.16 times the font size.
Exception: Human languages and scripts that do not make use of one or more of these text style properties in written text can conform using only the properties that exist for that combination of language and script.
Note 1
Content is not required to use these text spacing values. The requirement is to ensure that when a user overrides the authored text spacing, content or functionality is not lost.
Note 2
Writing systems for some languages use different text spacing settings, such as paragraph start indent. Authors are encouraged to follow locally available guidance for improving readability and legibility of text in their writing system.

### Success Criterion 1.4.13 Content on Hover or Focus

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#content-on-hover-or-focus)

**(Level AA)**
Where receiving and then removing pointer hover or keyboard focus triggers additional content to become visible and then hidden, the following are true:
**Dismissible**
**Hoverable**
**Persistent**
Exception: The visual presentation of the additional content is controlled by the user agent and is not modified by the author.
Note 1
Examples of additional content controlled by the user agent include browser tooltips created through use of the HTML title attribute [HTML].
Note 2
Custom tooltips, sub-menus, and other nonmodal popups that display on hover and focus are examples of additional content covered by this criterion.
Note 3
This criterion applies to content that appears in addition to the triggering component itself. Since hidden components that are made visible on keyboard focus (such as links used to skip to another part of a page) do not present additional content they are not covered by this criterion.

## 2. Operable

### Guideline 2.1 Keyboard Accessible

### Success Criterion 2.1.1 Keyboard

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#keyboard)

**(Level A)**
All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes, except where the underlying function requires input that depends on the path of the user's movement and not just the endpoints.
Note 1
This exception relates to the underlying function, not the input technique. For example, if using handwriting to enter text, the input technique (handwriting) requires path-dependent input but the underlying function (text input) does not.
Note 2
This does not forbid and should not discourage providing mouse input or other input methods in addition to keyboard operation.

### Success Criterion 2.1.2 No Keyboard Trap

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#no-keyboard-trap)

**(Level A)**
If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away from that component using only a keyboard interface, and, if it requires more than unmodified arrow or tab keys or other standard exit methods, the user is advised of the method for moving focus away.
Note
Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.

### Success Criterion 2.1.3 Keyboard (No Exception)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#keyboard-no-exception)

**(Level AAA)**
All functionality of the content is operable through a keyboard interface without requiring specific timings for individual keystrokes.

### Success Criterion 2.1.4 Character Key Shortcuts

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/character-key-shortcuts.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#character-key-shortcuts)

**(Level A)**
If a keyboard shortcut is implemented in content using only letter (including upper- and lower-case letters), punctuation, number, or symbol characters, then at least one of the following is true:
**Turn off**
**Remap**
**Active only on focus**

### Guideline 2.2 Enough Time

### Success Criterion 2.2.1 Timing Adjustable

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#timing-adjustable)

**(Level A)**
For each time limit that is set by the content, at least one of the following is true:
**Turn off**
The user is allowed to turn off the time limit before encountering it; or
**Adjust**
The user is allowed to adjust the time limit before encountering it over a wide range that is at least ten times the length of the default setting; or
**Extend**
The user is warned before time expires and given at least 20 seconds to extend the time limit with a simple action (for example, "press the space bar"), and the user is allowed to extend the time limit at least ten times; or
**Real-time Exception**
The time limit is a required part of a real-time event (for example, an auction), and no alternative to the time limit is possible; or
**Essential Exception**
The time limit is essential and extending it would invalidate the activity; or
**20 Hour Exception**
The time limit is longer than 20 hours.
Note
This success criterion helps ensure that users can complete tasks without unexpected changes in content or context that are a result of a time limit. This success criterion should be considered in conjunction with Success Criterion 3.2.1, which puts limits on changes of content or context as a result of user action.

### Success Criterion 2.2.2 Pause, Stop, Hide

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#pause-stop-hide)

**(Level A)**
For moving, blinking, scrolling, or auto-updating information, all of the following are true:
**Moving, blinking, scrolling**
For any moving, blinking or scrolling information that (1) starts automatically, (2) lasts more than five seconds, and (3) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it unless the movement, blinking, or scrolling is part of an activity where it is essential; and
**Auto-updating**
For any auto-updating information that (1) starts automatically and (2) is presented in parallel with other content, there is a mechanism for the user to pause, stop, or hide it or to control the frequency of the update unless the auto-updating is part of an activity where it is essential.
Note 1
For requirements related to flickering or flashing content, refer to Guideline 2.3.
Note 2
Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.
Note 3
Content that is updated periodically by software or that is streamed to the user agent is not required to preserve or present information that is generated or received between the initiation of the pause and resuming presentation, as this may not be technically possible, and in many situations could be misleading to do so.
Note 4
An animation that occurs as part of a preload phase or similar situation can be considered essential if interaction cannot occur during that phase for all users and if not indicating progress could confuse users or cause them to think that content was frozen or broken.

### Success Criterion 2.2.3 No Timing

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#no-timing)

**(Level AAA)**
Timing is not an essential part of the event or activity presented by the content, except for non-interactive synchronized media and real-time events.

### Success Criterion 2.2.4 Interruptions

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#interruptions)

**(Level AAA)**
Interruptions can be postponed or suppressed by the user, except interruptions involving an emergency.

### Success Criterion 2.2.5 Re-authenticating

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/re-authenticating.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#re-authenticating)

**(Level AAA)**
When an authenticated session expires, the user can continue the activity without loss of data after re-authenticating.

### Success Criterion 2.2.6 Timeouts

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/timeouts.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#timeouts)

**(Level AAA)**
Users are warned of the duration of any user inactivity that could cause data loss, unless the data is preserved for more than 20 hours when the user does not take any actions.
Note
Privacy regulations may require explicit user consent before user identification has been authenticated and before user data is preserved. In cases where the user is a minor, explicit consent may not be solicited in most jurisdictions, countries or regions. Consultation with privacy professionals and legal counsel is advised when considering data preservation as an approach to satisfy this success criterion.

### Guideline 2.3 Seizures and Physical Reactions

### Success Criterion 2.3.1 Three Flashes or Below Threshold

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#three-flashes-or-below-threshold)

**(Level A)**
Web pages do not contain anything that flashes more than three times in any one second period, or the flash is below the general flash and red flash thresholds.
Note
Since any content that does not meet this success criterion can interfere with a user's ability to use the whole page, all content on the web page (whether it is used to meet other success criteria or not) must meet this success criterion. See Conformance Requirement 5: Non-Interference.

### Success Criterion 2.3.2 Three Flashes

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#three-flashes)

**(Level AAA)**
Web pages do not contain anything that flashes more than three times in any one second period.

### Success Criterion 2.3.3 Animation from Interactions

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#animation-from-interactions)

**(Level AAA)**
Motion animation triggered by interaction can be disabled, unless the animation is essential to the functionality or the information being conveyed.

### Guideline 2.4 Navigable

### Success Criterion 2.4.1 Bypass Blocks

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#bypass-blocks)

**(Level A)**
A mechanism is available to bypass blocks of content that are repeated on multiple web pages.

### Success Criterion 2.4.2 Page Titled

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#page-titled)

**(Level A)**
Web pages have titles that describe topic or purpose.

### Success Criterion 2.4.3 Focus Order

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#focus-order)

**(Level A)**
If a web page can be navigated sequentially and the navigation sequences affect meaning or operation, focusable components receive focus in an order that preserves meaning and operability.

### Success Criterion 2.4.4 Link Purpose (In Context)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#link-purpose-in-context)

**(Level A)**
The purpose of each link can be determined from the link text alone or from the link text together with its programmatically determined link context, except where the purpose of the link would be ambiguous to users in general.

### Success Criterion 2.4.5 Multiple Ways

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/multiple-ways.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#multiple-ways)

**(Level AA)**
More than one way is available to locate a web page within a set of web pages except where the web page is the result of, or a step in, a process.

### Success Criterion 2.4.6 Headings and Labels

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#headings-and-labels)

**(Level AA)**
Headings and labels describe topic or purpose.

### Success Criterion 2.4.7 Focus Visible

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#focus-visible)

**(Level AA)**
Any keyboard operable user interface has a mode of operation where the keyboard focus indicator is visible.

### Success Criterion 2.4.8 Location

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/location.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#location)

**(Level AAA)**
Information about the user's location within a set of web pages is available.

### Success Criterion 2.4.9 Link Purpose (Link Only)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-link-only.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#link-purpose-link-only)

**(Level AAA)**
A mechanism is available to allow the purpose of each link to be identified from link text alone, except where the purpose of the link would be ambiguous to users in general.

### Success Criterion 2.4.10 Section Headings

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/section-headings.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#section-headings)

**(Level AAA)**
Section headings are used to organize the content.
Note 1
"Heading" is used in its general sense and includes titles and other ways to add a heading to different types of content.
Note 2
This success criterion covers sections within writing, not user interface components. User interface components are covered under Success Criterion 4.1.2.

### Success Criterion 2.4.11 Focus Not Obscured (Minimum)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#focus-not-obscured-minimum)

**(Level AA)**
New
When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content.
Note 1
Where content in a configurable interface can be repositioned by the user, then only the initial positions of user-movable content are considered for testing and conformance of this success criterion.
Note 2
Content opened by the user may obscure the component receiving focus. If the user can reveal the focused component without advancing the keyboard focus, the component with focus is not considered visually hidden due to author-created content.

### Success Criterion 2.4.12 Focus Not Obscured (Enhanced)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-enhanced.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#focus-not-obscured-enhanced)

**(Level AAA)**
New
When a user interface component receives keyboard focus, no part of the component is hidden by author-created content.

### Success Criterion 2.4.13 Focus Appearance

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#focus-appearance)

**(Level AAA)**
New
When the keyboard focus indicator is visible, an area of the focus indicator meets all the following:
- is at least as large as the area of a 2 CSS pixel thick perimeter of the unfocused component or sub-component, and
- has a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states.
Exceptions:
- The focus indicator is determined by the user agent and cannot be adjusted by the author, or
- The focus indicator and the indicator's background color are not modified by the author.
Note 1
What is perceived as the user interface component or sub-component (to determine the perimeter) depends on its visual presentation. The visual presentation includes the component's visible content, border, and component-specific background. It does not include shadow and glow effects outside the component's content, background, or border.
Note 2
Examples of sub-components that may receive a focus indicator are menu items in an opened drop-down menu, or focusable cells in a grid.
Note 3
Contrast calculations can be based on colors defined within the technology (such as HTML, CSS, and SVG). Pixels modified by user agent resolution enhancements and anti-aliasing can be ignored.

### Guideline 2.5 Input Modalities

### Success Criterion 2.5.1 Pointer Gestures

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/pointer-gestures.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#pointer-gestures)

**(Level A)**
All functionality that uses multipoint or path-based gestures for operation can be operated with a single pointer without a path-based gesture, unless a multipoint or path-based gesture is essential.
Note
This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).

### Success Criterion 2.5.2 Pointer Cancellation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/pointer-cancellation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#pointer-cancellation)

**(Level A)**
For functionality that can be operated using a single pointer, at least one of the following is true:
**No Down-Event**
**Abort or Undo**
**Up Reversal**
**Essential**
Note 1
Functions that emulate a keyboard or numeric keypad key press are considered essential.
Note 2
This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).

### Success Criterion 2.5.3 Label in Name

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#label-in-name)

**(Level A)**
For user interface components with labels that include text or images of text, the name contains the text that is presented visually.
Note
A best practice is to have the text of the label at the start of the name.

### Success Criterion 2.5.4 Motion Actuation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#motion-actuation)

**(Level A)**
Functionality that can be operated by device motion or user motion can also be operated by user interface components and responding to the motion can be disabled to prevent accidental actuation, except when:
**Supported Interface**
**Essential**

### Success Criterion 2.5.5 Target Size (Enhanced)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#target-size-enhanced)

**(Level AAA)**
The size of the target for pointer inputs is at least 44 by 44 CSS pixels except when:
**Equivalent**
**Inline**
**User Agent Control**
**Essential**

### Success Criterion 2.5.6 Concurrent Input Mechanisms

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/concurrent-input-mechanisms.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#concurrent-input-mechanisms)

**(Level AAA)**
Web content does not restrict use of input modalities available on a platform except where the restriction is essential, required to ensure the security of the content, or required to respect user settings.

### Success Criterion 2.5.7 Dragging Movements

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#dragging-movements)

**(Level AA)**
New
All functionality that uses a dragging movement for operation can be achieved by a single pointer without dragging, unless dragging is essential or the functionality is determined by the user agent and not modified by the author.
Note
This requirement applies to web content that interprets pointer actions (i.e., this does not apply to actions that are required to operate the user agent or assistive technology).

### Success Criterion 2.5.8 Target Size (Minimum)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#target-size-minimum)

**(Level AA)**
New
The size of the target for pointer inputs is at least 24 by 24 CSS pixels, except when:
**Spacing**
**Equivalent**
**Inline**
**User Agent Control**
**Essential**
Note 1
Targets that allow for values to be selected spatially based on position within the target are considered one target for the purpose of the success criterion. Examples include sliders, color pickers displaying a gradient of colors, or editable areas where you position the cursor.
Note 2
For inline targets the line-height should be interpreted as perpendicular to the flow of text. For example, in a language displayed vertically, the line-height would be horizontal.

## 3. Understandable

### Guideline 3.1 Readable

### Success Criterion 3.1.1 Language of Page

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#language-of-page)

**(Level A)**
The default human language of each web page can be programmatically determined.

### Success Criterion 3.1.2 Language of Parts

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#language-of-parts)

**(Level AA)**
The human language of each passage or phrase in the content can be programmatically determined except for proper names, technical terms, words of indeterminate language, and words or phrases that have become part of the vernacular of the immediately surrounding text.

### Success Criterion 3.1.3 Unusual Words

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/unusual-words.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#unusual-words)

**(Level AAA)**
A mechanism is available for identifying specific definitions of words or phrases used in an unusual or restricted way, including idioms and jargon.

### Success Criterion 3.1.4 Abbreviations

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/abbreviations.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#abbreviations)

**(Level AAA)**
A mechanism for identifying the expanded form or meaning of abbreviations is available.

### Success Criterion 3.1.5 Reading Level

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/reading-level.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#reading-level)

**(Level AAA)**
When text requires reading ability more advanced than the lower secondary education level after removal of proper names and titles, supplemental content, or a version that does not require reading ability more advanced than the lower secondary education level, is available.

### Success Criterion 3.1.6 Pronunciation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/pronunciation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#pronunciation)

**(Level AAA)**
A mechanism is available for identifying specific pronunciation of words where meaning of the words, in context, is ambiguous without knowing the pronunciation.

### Guideline 3.2 Predictable

### Success Criterion 3.2.1 On Focus

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/on-focus.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#on-focus)

**(Level A)**
When any user interface component receives focus, it does not initiate a change of context.

### Success Criterion 3.2.2 On Input

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/on-input.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#on-input)

**(Level A)**
Changing the setting of any user interface component does not automatically cause a change of context unless the user has been advised of the behavior before using the component.

### Success Criterion 3.2.3 Consistent Navigation

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#consistent-navigation)

**(Level AA)**
Navigational mechanisms that are repeated on multiple web pages within a set of web pages occur in the same relative order each time they are repeated, unless a change is initiated by the user.

### Success Criterion 3.2.4 Consistent Identification

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/consistent-identification.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#consistent-identification)

**(Level AA)**
Components that have the same functionality within a set of web pages are identified consistently.

### Success Criterion 3.2.5 Change on Request

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/change-on-request.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#change-on-request)

**(Level AAA)**
Changes of context are initiated only by user request or a mechanism is available to turn off such changes.

### Success Criterion 3.2.6 Consistent Help

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/consistent-help.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#consistent-help)

**(Level A)**
New
If a web page contains any of the following help mechanisms, and those mechanisms are repeated on multiple web pages within a set of web pages, they occur in the same order relative to other page content, unless a change is initiated by the user:
- Human contact details;
- Human contact mechanism;
- Self-help option;
- A fully automated contact mechanism.
Note 1
Help mechanisms may be provided directly on the page, or may be provided via a direct link to a different page containing the information.
Note 2
For this success criterion, "the same order relative to other page content" can be thought of as how the content is ordered when the page is serialized. The visual position of a help mechanism is likely to be consistent across pages for the same page variation (e.g., CSS break-point). The user can initiate a change, such as changing the page's zoom or orientation, which may trigger a different page variation. This criterion is concerned with relative order across pages displayed in the same page variation (e.g., same zoom level and orientation).

### Guideline 3.3 Input Assistance

### Success Criterion 3.3.1 Error Identification

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#error-identification)

**(Level A)**
If an input error is automatically detected, the item that is in error is identified and the error is described to the user in text.

### Success Criterion 3.3.2 Labels or Instructions

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#labels-or-instructions)

**(Level A)**
Labels or instructions are provided when content requires user input.

### Success Criterion 3.3.3 Error Suggestion

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/error-suggestion.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#error-suggestion)

**(Level AA)**
If an input error is automatically detected and suggestions for correction are known, then the suggestions are provided to the user, unless it would jeopardize the security or purpose of the content.

### Success Criterion 3.3.4 Error Prevention (Legal, Financial, Data)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-legal-financial-data.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#error-prevention-legal-financial-data)

**(Level AA)**
For web pages that cause legal commitments or financial transactions for the user to occur, that modify or delete user-controllable data in data storage systems, or that submit user test responses, at least one of the following is true:
**Reversible**
**Checked**
**Confirmed**

### Success Criterion 3.3.5 Help

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/help.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#help)

**(Level AAA)**
Context-sensitive help is available.

### Success Criterion 3.3.6 Error Prevention (All)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/error-prevention-all.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#error-prevention-all)

**(Level AAA)**
For web pages that require the user to submit information, at least one of the following is true:
**Reversible**
**Checked**
**Confirmed**

### Success Criterion 3.3.7 Redundant Entry

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#redundant-entry)

**(Level A)**
New
Information previously entered by or provided to the user that is required to be entered again in the same process is either:
- auto-populated, or
- available for the user to select.
Except when:
- re-entering the information is essential,
- the information is required to ensure the security of the content, or
- previously entered information is no longer valid.

### Success Criterion 3.3.8 Accessible Authentication (Minimum)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#accessible-authentication-minimum)

**(Level AA)**
New
A cognitive function test (such as remembering a password or solving a puzzle) is not required for any step in an authentication process unless that step provides at least one of the following:
**Alternative**
**Mechanism**
**Object Recognition**
**Personal Content**
Note 1
"Object recognition" and "Personal content" may be represented by images, video, or audio.
Note 2
Examples of mechanisms that satisfy this criterion include:
- support for password entry by password managers to reduce memory need, and
- copy and paste to reduce the cognitive burden of re-typing.

### Success Criterion 3.3.9 Accessible Authentication (Enhanced)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-enhanced.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#accessible-authentication-enhanced)

**(Level AAA)**
New
A cognitive function test (such as remembering a password or solving a puzzle) is not required for any step in an authentication process unless that step provides at least one of the following:
**Alternative**
**Mechanism**

## 4. Robust

### Guideline 4.1 Compatible

### Success Criterion 4.1.1 Parsing (Obsolete and removed)

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/parsing.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#parsing)
Note
This criterion was originally adopted to address problems that assistive technology had directly parsing HTML. Assistive technology no longer has any need to directly parse HTML. Consequently, these problems either no longer exist or are addressed by other criteria. This criterion no longer has utility and is removed.

### Success Criterion 4.1.2 Name, Role, Value

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#name-role-value)

**(Level A)**
For all user interface components (including but not limited to: form elements, links and components generated by scripts), the name and role can be programmatically determined; states, properties, and values that can be set by the user can be programmatically set; and notification of changes to these items is available to user agents, including assistive technologies.
Note
This success criterion is primarily for web authors who develop or script their own user interface components. For example, standard HTML controls already meet this success criterion when used according to specification.

### Success Criterion 4.1.3 Status Messages

[Understanding](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
[How to Meet](https://www.w3.org/WAI/WCAG22/quickref/#status-messages)

**(Level AA)**
In content implemented using markup languages, status messages can be programmatically determined through role or properties such that they can be presented to the user by assistive technologies without receiving focus.
