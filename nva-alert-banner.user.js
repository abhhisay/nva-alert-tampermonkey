// ==UserScript==
// @name         NVA Alert Banner - T4 Ticket Guidelines
// @namespace    http://tampermonkey.net/
// @version      3.2
// @description  Display notification banner with T4 ticket handling guidelines on SIM/T.corp/Issues ticket creation pages. Shows every visit - no session storage.
// @author       abhhisay
// @match        https://sim.amazon.com/issues/create*
// @match        https://sim.amazon.com/issues/create?template*
// @match        https://t.corp.amazon.com/create*
// @match        https://t.corp.amazon.com/create/templates*
// @match        https://t.corp.amazon.com/quicklink*
// @match        https://t.corp.amazon.com/create/quicklink*
// @match        https://tt.amazon.com/quicklink*
// @match        https://issues.amazon.com/issues/create*
// @match        https://issues.amazon.com/issues/create?template*
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION SECTION
    // Customize colors, timing, and styles here
    // ============================================
    const CONFIG = {
        // Banner styling
        bannerBgColor: '#FFF3CD',
        bannerBgColorAlt: '#FFE082',
        bannerTextColor: '#856404',
        bannerBorderColor: '#FFEAA7',
        closeBtnColor: '#856404',
        closeBtnHoverColor: '#533F03',

        // Expanded section styling
        expandedBgColor: '#FFFBEB',
        expandedBorderColor: '#F59E0B',
        criticalBgColor: '#FEF2F2',
        criticalBorderColor: '#EF4444',

        // Animation settings
        blinkDuration: 9000,
        blinkInterval: 500,
        fadeInDuration: '0.5s',

        // Sizing
        bannerMinHeight: '55px',
        fontSize: '15px',
        zIndex: 99999,

        // Credit
        creditName: 'abhhisay'
    };

    // ============================================
    // COPY TEMPLATE CONTENT
    // Template text copied to clipboard on click
    // ============================================
    const COPY_TEMPLATE = `Title = Marketplace | Seller_ID | Relevant_Identifier | Issue_Description

🔹 Seller ID:
🔹 Case ID:
🔹 Marketplace:
🔹 Relevant Identifiers (ASIN/SKU/Order ID/Shipment ID):
🔹 Detailed seller issue description:
🔹 Full error screenshots with URL visible (if applicable):
🔹 Quote the specific SOP and use case that led to ticket creation:
🔹 Referenced SOPs that didn't resolve the issue:
🔹 Complete error message details (if applicable): `;

    // ============================================
    // GUIDELINES CONTENT
    // The detailed guidelines to display
    // ============================================
    const GUIDELINES_CONTENT = `
        <div class="guidelines-credit">
            📋 <strong>T4 Ticket Handling Guidelines</strong> | Curated by <span class="credit-name">${CONFIG.creditName}</span>
        </div>

        <div class="guidelines-intro">
            <em>This is a gentle reminder to ensure full compliance with our T4 ticket handling requirements. Please review and follow these guidelines carefully:</em>
        </div>

        <div class="guideline-section mandatory">
            <div class="section-header">📝 1. Ticketing 101 (Mandatory)</div>
            <ul>
                <li>Complete <strong>ALL</strong> template fields - no blanks allowed, including:
                    <ul>
                        <li>📝 Title</li>
                        <li>📝 Overview</li>
                        <li>📝 Water Rule</li>
                    </ul>
                </li>
                <li>Add <code>'N/A'</code> if there are no insights to provide for a specific field – every field in the ticket overview template must be acknowledged to follow best practices and maintain the highest standards</li>
            </ul>
        </div>

        <div class="guideline-section">
            <div class="section-header">✅ 2. Pre-Submission Validation Checklist</div>
            <p>Before raising any T4 ticket, verify:</p>
            <ul class="checklist">
                <li>✓ CTI and Group classification are correct</li>
                <li>✓ All mandatory template fields are completed with all available information</li>
                <li>✓ SOPs have been followed:
                    <ul>
                        <li><a href="https://knowledge.sps.amazon.dev/k?id=G63VS4WSFMK437YF&layer=Published%2FUS&locale=en-US&region=na" target="_blank" class="sop-link">📄 Submit a Seller Central Issue with a Ticket or SIM</a></li>
                        <li><a href="https://knowledge.sps.amazon.dev/k?id=GRVZTC7NLBPLYT57&layer=Published%2FUS&locale=en-US&region=na" target="_blank" class="sop-link">📄 SIM Ticketing User Guide</a></li>
                    </ul>
                </li>
            </ul>
        </div>

        <div class="guideline-section critical">
            <div class="section-header">🚫 3. Ticket Creation – Prohibited Practices (Critical)</div>
            <ul>
                <li><strong class="highlight-danger">Never clone any ticket</strong> – Cloning of SIM (COPY TO NEW) is an invalid practice</li>
                <li>The Actions button allows options like "Copy to New" and "Add Announcement" – these are <strong>NOT for SPS use</strong></li>
                <li>If the SOP has an incorrect QuickLink embedded or no workflow (RIVER, PWF, Tool, QuickLink, Resources) is available:
                    <ul>
                        <li>⚡ Manually raise the SIM by selecting the appropriate CTI</li>
                        <li>⚡ Complete all ticket fields manually</li>
                        <li>⚡ <strong>Do not use the copy/clone function under any circumstances</strong></li>
                    </ul>
                </li>
            </ul>
        </div>

        <div class="guideline-section highlight-section">
            <div class="section-header">
                📋 4. Essential Ticket Information Requirements
                <button class="nva-copy-key-btn" id="nva-copy-template-section" title="Copy ticket template to clipboard">Copy</button>
            </div>
            <p>Every ticket <span class="must-highlight">must</span> include:</p>
            <ul>
                <li>🔹 Seller Group ID/code, Case ID, Marketplace</li>
                <li>🔹 Relevant Identifiers (ASIN/SKU/Order ID/Shipment ID)</li>
                <li>🔹 Detailed seller issue description (include this even if the template lacks a dedicated field)</li>
                <li>🔹 Full error screenshots with URL visible</li>
                <li>🔹 Quote the specific SOP and use case that led to ticket creation</li>
                <li>🔹 Referenced SOPs that didn't resolve the issue</li>
                <li>🔹 Complete error message details</li>
            </ul>
        </div>

        <div class="guideline-section">
            <div class="section-header">📎 5. Attachments & Documentation</div>
            <ul>
                <li>📷 Attach all screenshots and supporting documents under the <span class="tab-button">Information tab</span></li>
                <li>📷 Ensure screenshots include the full page with URL visible</li>
                <li>📷 Include any relevant correspondence or evidence</li>
            </ul>
        </div>

        <div class="guideline-section critical">
            <div class="section-header">🔒 6. Ticket Privacy Settings (Critical)</div>
            <ul>
                <li>Set ticket privacy to <strong class="highlight-success">PUBLIC</strong> for further investigation</li>
                <li>If the public option is greyed out:
                    <ul>
                        <li>Add TS and POCs as watchers/essential users in the "Add Identity" column in the Edit Privacy/Permissions settings</li>
                        <li>Only add essential users to maintain security</li>
                        <li>⚠️ <em>Note: Some locked private tickets cannot be made public later</em></li>
                    </ul>
                </li>
            </ul>
        </div>

        <div class="guideline-section">
            <div class="section-header">🛠️ 7. Tool/Paragon Workflow Tickets</div>
            <ul>
                <li>Review the overview section/title thoroughly</li>
                <li>Ensure all mandatory information is added</li>
                <li>Verify the template is filled completely</li>
            </ul>
        </div>

        <div class="guideline-section">
            <div class="section-header">📤 8. Post-Submission Action</div>
            <ul>
                <li>📖 Read through all water rules under the <span class="tab-button">Communications tab</span> after raising a SIM</li>
                <li>👀 Monitor ticket progress and update accordingly</li>
            </ul>
        </div>

        <div class="guideline-section warning">
            <div class="section-header">🔄 9. Reopening T4 Tickets</div>
            <ul>
                <li>The requester will be changed to the person who is setting the ticket to the assigned status</li>
                <li>Ensure all ticketing guidelines are being followed thoroughly before reopening</li>
                <li>Edit the title and <strong>remove the "T4 Actioned" tag</strong></li>
                <li>Verify the SOP has been followed:
                    <a href="https://knowledge.sps.amazon.dev/k?id=GUID-05D796B5-D0FA-419A-9D55-0B8BA9F9C818&layer=Published%2FUS&locale=en-US&region=eu" target="_blank" class="sop-link">📄 Criteria to Reopen an Existing Ticket or SIM</a>
                </li>
                <li>⚠️ <strong class="highlight-warning">Note:</strong> Avoid reopening tickets marked as NVA. Doing so may transfer the "NVA/incorrect ticket" tag to your alias if you lack sufficient information.</li>
            </ul>
        </div>

        <div class="guideline-section">
            <div class="section-header">❌ 10. Closing Incorrectly Raised T4 Tickets</div>
            <ul>
                <li>No need to choose a closure code or Root Cause if it is showing as optional - can directly select resolve</li>
                <li>If Root Cause is required, search and select <code>"Housekeeping - Self-resolved - Temp issue"</code></li>
                <li>If "Housekeeping - Self-resolved - Temp issue" cannot be found in the Root Cause dropdown, skip the Root Cause selection</li>
                <li>📢 <strong class="highlight-danger">Mandatory:</strong> Leave a comment in communication stating <code>"No further action required from T4"</code></li>
            </ul>
        </div>

        <div class="guidelines-footer">
            <div class="why-matters">
                <span class="star-icon">⭐</span>
                <strong>Why This Matters:</strong> Proper documentation reduces NVA, accelerates resolution times, and maintains our service quality standards.
            </div>
            <p class="footer-note"><em>For questions or clarification, please contact the team.<br>Thank you for your cooperation and attention to detail.</em></p>
        </div>
    `;

    // ============================================
    // CSS STYLES
    // All styling for the banner and expanded content
    // ============================================
    const STYLES = `
        /* ========== ANIMATIONS ========== */

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeOut {
            from { opacity: 1; transform: translateY(0); }
            to { opacity: 0; transform: translateY(-30px); }
        }

        @keyframes bannerBlink {
            0%, 100% {
                background-color: ${CONFIG.bannerBgColor};
                box-shadow: 0 2px 15px rgba(245, 158, 11, 0.3);
            }
            50% {
                background-color: ${CONFIG.bannerBgColorAlt};
                box-shadow: 0 2px 25px rgba(245, 158, 11, 0.6);
            }
        }

        @keyframes buzz {
            0%, 100% { transform: translateX(0) rotate(0deg); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-3px) rotate(-8deg); }
            20%, 40%, 60%, 80% { transform: translateX(3px) rotate(8deg); }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.15); opacity: 0.85; }
        }

        @keyframes glow {
            0%, 100% {
                text-shadow: 0 0 5px rgba(220, 38, 38, 0.5);
                filter: drop-shadow(0 0 3px rgba(255, 0, 0, 0.4));
            }
            50% {
                text-shadow: 0 0 20px rgba(220, 38, 38, 0.9), 0 0 35px rgba(220, 38, 38, 0.7);
                filter: drop-shadow(0 0 10px rgba(255, 0, 0, 0.8));
            }
        }

        @keyframes mustPulse {
            0%, 100% {
                background-color: #FEF3C7;
                box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.4);
            }
            50% {
                background-color: #FDE68A;
                box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.2);
            }
        }

        /* Feedback tooltip slide-in from the right toward left */
        @keyframes copyFeedbackSlideLeft {
            0% { opacity: 0; transform: translateX(10px); }
            15% { opacity: 1; transform: translateX(0); }
            80% { opacity: 1; transform: translateX(0); }
            100% { opacity: 0; transform: translateX(-6px); }
        }

        @keyframes ticketWiggle {
            0%, 100% { transform: rotate(0deg) scale(1); }
            15% { transform: rotate(-12deg) scale(1.12); }
            30% { transform: rotate(10deg) scale(1.12); }
            45% { transform: rotate(-8deg) scale(1.08); }
            60% { transform: rotate(6deg) scale(1.08); }
            75% { transform: rotate(-3deg) scale(1.04); }
            90% { transform: rotate(1deg) scale(1.02); }
        }

        /* ========== MAIN BANNER CONTAINER ========== */
        #nva-alert-banner {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            min-height: ${CONFIG.bannerMinHeight};
            background-color: ${CONFIG.bannerBgColor};
            color: ${CONFIG.bannerTextColor};
            z-index: ${CONFIG.zIndex};
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            font-size: ${CONFIG.fontSize};
            opacity: 0;
            animation: fadeIn ${CONFIG.fadeInDuration} ease-out forwards;
            border-bottom: 3px solid ${CONFIG.bannerBorderColor};
            box-sizing: border-box;
        }

        #nva-alert-banner.blinking {
            animation: fadeIn ${CONFIG.fadeInDuration} ease-out forwards,
                       bannerBlink ${CONFIG.blinkInterval}ms ease-in-out infinite;
        }

        #nva-alert-banner.static {
            animation: none;
            opacity: 1;
            background-color: ${CONFIG.bannerBgColor};
        }

        #nva-alert-banner.closing {
            animation: fadeOut 0.4s ease-out forwards;
        }

        /* ========== MAIN BANNER CONTENT ========== */
        .nva-banner-main {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 14px 24px;
            flex-wrap: wrap;
            gap: 12px;
        }

        /* ========== ALERT MESSAGE ========== */
        .nva-banner-message {
            display: flex;
            align-items: center;
            gap: 12px;
            flex: 1;
            min-width: 250px;
        }

        .nva-alert-icon {
            font-size: 26px;
            display: inline-block;
            animation: buzz 0.4s ease-in-out infinite, glow 1.2s ease-in-out infinite;
        }

        #nva-alert-banner.static .nva-alert-icon {
            animation: pulse 2s ease-in-out infinite;
        }

        .nva-alert-text {
            font-weight: 600;
            line-height: 1.5;
            letter-spacing: 0.2px;
        }

        .nva-alert-text strong {
            color: #B45309;
            font-weight: 700;
            font-size: 16px;
        }

        .nva-guidelines-link {
            color: ${CONFIG.bannerTextColor};
            text-decoration: none;
            border-bottom: 2px dotted ${CONFIG.bannerTextColor};
            font-weight: 700;
            cursor: pointer;
            transition: all 0.3s ease;
            padding: 2px 4px;
            border-radius: 3px;
        }

        .nva-guidelines-link:hover {
            background-color: rgba(133, 100, 4, 0.15);
            border-bottom-style: solid;
            color: ${CONFIG.closeBtnHoverColor};
        }

        /* ========== BANNER ACTIONS ========== */
        .nva-banner-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            flex-shrink: 0;
        }

        /* ========== BANNER COPY TICKET BUTTON (🎫 Emoji) ========== */
        .nva-copy-ticket-btn {
            position: relative;
            background: transparent;
            border: none;
            cursor: pointer;
            font-size: 34px;
            line-height: 1;
            padding: 0;
            margin: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            width: 46px;
            height: 46px;
            transition: transform 0.2s ease, filter 0.2s ease;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
            outline: none;
            -webkit-tap-highlight-color: transparent;
        }

        .nva-copy-ticket-btn:hover {
            transform: scale(1.18);
            filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.3));
        }

        .nva-copy-ticket-btn:active {
            transform: scale(0.95);
            filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.2));
        }

        .nva-copy-ticket-btn.clicked {
            animation: ticketWiggle 0.6s ease-in-out;
        }

        /* ========== COPY FEEDBACK TOOLTIP — LEFT SIDE OF 🎫 ========== */
        .nva-copy-feedback {
            position: absolute;
            right: calc(100% + 10px);
            top: 50%;
            transform: translateY(-50%);
            background: #059669;
            color: white;
            font-size: 11px;
            font-weight: 700;
            padding: 5px 12px;
            border-radius: 6px;
            white-space: nowrap;
            pointer-events: none;
            opacity: 0;
            z-index: 100000;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            letter-spacing: 0.3px;
            font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Arrow pointing RIGHT toward the 🎫 button */
        .nva-copy-feedback::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 100%;
            transform: translateY(-50%);
            border: 5px solid transparent;
            border-left-color: #059669;
        }

        .nva-copy-feedback.show {
            animation: copyFeedbackSlideLeft 1.4s ease-out forwards;
        }

        .nva-copy-feedback.error {
            background: #DC2626;
        }

        .nva-copy-feedback.error::after {
            border-left-color: #DC2626;
        }

        /* ========== SECTION 4 COPY KEY BUTTON (Keyboard Style) ========== */
        .nva-copy-key-btn {
            display: inline-block;
            background: linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 50%, #E5E7EB 100%);
            border: 1px solid #9CA3AF;
            border-radius: 6px;
            padding: 4px 14px;
            font-weight: 700;
            font-size: 13px;
            color: #374151;
            box-shadow:
                0 2px 0 #9CA3AF,
                0 3px 3px rgba(0, 0, 0, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
            text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
            position: relative;
            top: -1px;
            transition: all 0.15s ease;
            cursor: pointer;
            margin-left: 12px;
            font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
            letter-spacing: 0.3px;
            user-select: none;
            -webkit-user-select: none;
            outline: none;
            vertical-align: middle;
        }

        .nva-copy-key-btn:hover {
            background: linear-gradient(180deg, #F9FAFB 0%, #E5E7EB 50%, #D1D5DB 100%);
            box-shadow:
                0 1px 0 #9CA3AF,
                0 2px 2px rgba(0, 0, 0, 0.12),
                inset 0 1px 0 rgba(255, 255, 255, 0.6);
            top: 0px;
            color: #1F2937;
        }

        .nva-copy-key-btn:active {
            background: linear-gradient(180deg, #E5E7EB 0%, #D1D5DB 50%, #C6CAD0 100%);
            box-shadow:
                0 0px 0 #9CA3AF,
                0 1px 1px rgba(0, 0, 0, 0.1),
                inset 0 1px 2px rgba(0, 0, 0, 0.1);
            top: 1px;
        }

        .nva-copy-key-btn.copied {
            background: linear-gradient(180deg, #D1FAE5 0%, #A7F3D0 50%, #6EE7B7 100%);
            border-color: #059669;
            color: #065F46;
            box-shadow:
                0 2px 0 #059669,
                0 3px 3px rgba(5, 150, 105, 0.2),
                inset 0 1px 0 rgba(255, 255, 255, 0.6);
            text-shadow: none;
        }

        /* ========== EXPAND BUTTON ========== */
        .nva-expand-btn {
            background: linear-gradient(135deg, ${CONFIG.bannerTextColor} 0%, ${CONFIG.closeBtnHoverColor} 100%);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 8px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .nva-expand-btn:hover {
            background: linear-gradient(135deg, ${CONFIG.closeBtnHoverColor} 0%, #3D2E02 100%);
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        }

        .nva-expand-btn:active {
            transform: translateY(0);
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .nva-expand-btn .nva-arrow {
            transition: transform 0.3s ease;
            font-size: 11px;
        }

        .nva-expand-btn.expanded .nva-arrow {
            transform: rotate(180deg);
        }

        /* ========== CLOSE BUTTON ========== */
        .nva-close-btn {
            background: transparent;
            border: 2px solid ${CONFIG.closeBtnColor};
            color: ${CONFIG.closeBtnColor};
            width: 36px;
            height: 36px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 20px;
            font-weight: bold;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
            line-height: 1;
        }

        .nva-close-btn:hover {
            background-color: ${CONFIG.closeBtnColor};
            color: white;
            transform: rotate(90deg) scale(1.1);
            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.25);
        }

        .nva-close-btn:active {
            transform: rotate(90deg) scale(1);
        }

        /* ========== EXPANDED GUIDELINES SECTION ========== */
        .nva-guidelines-expanded {
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1),
                        padding 0.3s ease,
                        opacity 0.3s ease;
            background-color: ${CONFIG.expandedBgColor};
            border-top: 1px solid ${CONFIG.bannerBorderColor};
            opacity: 0;
        }

        .nva-guidelines-expanded.show {
            max-height: 4000px;
            padding: 25px;
            opacity: 1;
            overflow-y: auto;
        }

        .nva-guidelines-content {
            max-width: 1100px;
            margin: 0 auto;
            max-height: 68vh;
            overflow-y: auto;
            padding-right: 15px;
        }

        /* Custom Scrollbar */
        .nva-guidelines-content::-webkit-scrollbar { width: 10px; }
        .nva-guidelines-content::-webkit-scrollbar-track { background: #F3F4F6; border-radius: 5px; }
        .nva-guidelines-content::-webkit-scrollbar-thumb {
            background: linear-gradient(180deg, ${CONFIG.bannerTextColor} 0%, ${CONFIG.closeBtnHoverColor} 100%);
            border-radius: 5px;
            border: 2px solid #F3F4F6;
        }
        .nva-guidelines-content::-webkit-scrollbar-thumb:hover { background: ${CONFIG.closeBtnHoverColor}; }

        /* ========== CREDIT SECTION ========== */
        .guidelines-credit {
            font-size: 22px;
            font-weight: 700;
            color: ${CONFIG.closeBtnHoverColor};
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 3px solid ${CONFIG.expandedBorderColor};
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
            text-align: center;
        }

        .credit-name {
            color: #D97706;
            font-style: italic;
            background: linear-gradient(135deg, #F59E0B 0%, #D97706 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-size: 20px;
        }

        .guidelines-intro {
            background: linear-gradient(135deg, white 0%, #FEF3C7 100%);
            padding: 18px 22px;
            border-radius: 12px;
            margin-bottom: 25px;
            border-left: 5px solid ${CONFIG.expandedBorderColor};
            font-size: 14px;
            line-height: 1.7;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
        }

        /* ========== GUIDELINE SECTIONS ========== */
        .guideline-section {
            background-color: white;
            border-radius: 12px;
            padding: 20px 22px;
            margin-bottom: 18px;
            border: 1px solid #E5E7EB;
            transition: all 0.3s ease;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
        }

        .guideline-section:hover {
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
            border-color: ${CONFIG.expandedBorderColor};
            transform: translateY(-3px);
        }

        .guideline-section.critical {
            border-left: 5px solid ${CONFIG.criticalBorderColor};
            background: linear-gradient(135deg, ${CONFIG.criticalBgColor} 0%, #FEE2E2 100%);
        }
        .guideline-section.critical:hover { border-color: ${CONFIG.criticalBorderColor}; }

        .guideline-section.warning {
            border-left: 5px solid #F59E0B;
            background: linear-gradient(135deg, #FFFBEB 0%, #FEF3C7 100%);
        }

        .guideline-section.mandatory {
            border-left: 5px solid #3B82F6;
            background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%);
        }

        .guideline-section.highlight-section {
            border-left: 5px solid #8B5CF6;
            background: linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 100%);
        }

        .section-header {
            font-weight: 700;
            font-size: 17px;
            color: ${CONFIG.closeBtnHoverColor};
            margin-bottom: 14px;
            padding-bottom: 10px;
            border-bottom: 2px dashed #E5E7EB;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .guideline-section.critical .section-header { color: #DC2626; border-bottom-color: #FECACA; }
        .guideline-section.warning .section-header { color: #B45309; border-bottom-color: #FDE68A; }
        .guideline-section.mandatory .section-header { color: #1D4ED8; border-bottom-color: #BFDBFE; }
        .guideline-section.highlight-section .section-header { color: #7C3AED; border-bottom-color: #DDD6FE; }

        /* Lists */
        .guideline-section ul { margin: 12px 0; padding-left: 26px; }
        .guideline-section li { margin-bottom: 10px; line-height: 1.7; position: relative; }
        .guideline-section ul ul { margin-top: 10px; margin-bottom: 6px; }
        .guideline-section p { margin: 10px 0; line-height: 1.7; }

        .checklist li { color: #059669; font-weight: 600; }

        /* ========== TAB BUTTON STYLING (3D Effect) ========== */
        .tab-button {
            display: inline-block;
            background: linear-gradient(180deg, #FFFFFF 0%, #F3F4F6 50%, #E5E7EB 100%);
            border: 1px solid #9CA3AF;
            border-radius: 6px;
            padding: 4px 12px;
            font-weight: 600;
            font-size: 13px;
            color: #374151;
            box-shadow:
                0 2px 0 #9CA3AF,
                0 3px 3px rgba(0, 0, 0, 0.15),
                inset 0 1px 0 rgba(255, 255, 255, 0.8);
            text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
            position: relative;
            top: -1px;
            transition: all 0.15s ease;
            cursor: default;
            margin: 0 3px;
        }

        .tab-button:hover {
            background: linear-gradient(180deg, #F9FAFB 0%, #E5E7EB 50%, #D1D5DB 100%);
            box-shadow:
                0 1px 0 #9CA3AF,
                0 2px 2px rgba(0, 0, 0, 0.12),
                inset 0 1px 0 rgba(255, 255, 255, 0.6);
            top: 0px;
        }

        /* ========== MUST HIGHLIGHT ========== */
        .must-highlight {
            display: inline-block;
            background-color: #FEF3C7;
            color: #92400E;
            font-weight: 800;
            font-size: 15px;
            padding: 2px 10px;
            border-radius: 4px;
            border: 2px solid #F59E0B;
            animation: mustPulse 2s ease-in-out infinite;
            text-transform: uppercase;
            letter-spacing: 1px;
        }

        /* Links */
        .sop-link {
            color: #2563EB;
            text-decoration: none;
            font-weight: 600;
            border-bottom: 1px dashed #2563EB;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 4px;
        }

        .sop-link:hover {
            color: #1D4ED8;
            border-bottom-style: solid;
            background-color: #EFF6FF;
            padding: 2px 6px;
            border-radius: 4px;
            margin: -2px -6px;
        }

        /* Highlight Classes */
        .highlight-danger {
            color: #DC2626;
            background-color: #FEE2E2;
            padding: 3px 8px;
            border-radius: 4px;
            font-weight: 700;
        }

        .highlight-success {
            color: #059669;
            background-color: #D1FAE5;
            padding: 3px 8px;
            border-radius: 4px;
            font-weight: 700;
        }

        .highlight-warning {
            color: #D97706;
            background-color: #FEF3C7;
            padding: 3px 8px;
            border-radius: 4px;
            font-weight: 700;
        }

        /* Code styling */
        code {
            background-color: #F3F4F6;
            padding: 3px 8px;
            border-radius: 4px;
            font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
            font-size: 13px;
            color: #1F2937;
            border: 1px solid #E5E7EB;
        }

        /* ========== FOOTER SECTION ========== */
        .guidelines-footer {
            margin-top: 28px;
            padding-top: 22px;
            border-top: 3px solid ${CONFIG.expandedBorderColor};
        }

        .why-matters {
            background: linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%);
            padding: 18px 22px;
            border-radius: 12px;
            margin-bottom: 15px;
            font-size: 15px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-shadow: 0 3px 12px rgba(245, 158, 11, 0.25);
            border: 1px solid #F59E0B;
        }

        .star-icon {
            font-size: 24px;
            animation: pulse 2s ease-in-out infinite;
        }

        .footer-note {
            color: #6B7280;
            font-size: 14px;
            text-align: center;
            margin-top: 15px;
            line-height: 1.6;
        }

        /* ========== PAGE CONTENT SPACER ========== */
        #nva-banner-spacer {
            height: 0;
            transition: height 0.3s ease;
        }

        /* ========== RESPONSIVE DESIGN ========== */
        @media (max-width: 900px) {
            .nva-banner-main { padding: 12px 18px; }
            .nva-alert-text { font-size: 14px; }
            .nva-alert-icon { font-size: 22px; }
            .nva-expand-btn { padding: 8px 14px; font-size: 12px; }
            .nva-close-btn { width: 32px; height: 32px; font-size: 18px; }
            .nva-copy-ticket-btn { font-size: 28px; width: 40px; height: 40px; }
            .nva-guidelines-expanded.show { padding: 18px; }
            .guideline-section { padding: 16px 18px; }
            .section-header { font-size: 15px; }
            .guidelines-credit { font-size: 18px; flex-direction: column; }
        }

        @media (max-width: 600px) {
            .nva-banner-main {
                flex-direction: column;
                align-items: stretch;
                padding: 12px 14px;
                gap: 10px;
            }
            .nva-banner-message {
                justify-content: center;
                text-align: center;
                flex-direction: column;
                gap: 8px;
            }
            .nva-banner-actions { justify-content: center; width: 100%; }
            .nva-alert-icon { font-size: 24px; }
            .nva-alert-text { font-size: 13px; }
            .nva-expand-btn { flex: 1; justify-content: center; }
            .nva-copy-ticket-btn { font-size: 30px; width: 42px; height: 42px; }
            .guidelines-credit { font-size: 16px; }
            .credit-name { font-size: 16px; }
            .guideline-section { padding: 14px 16px; }
            .section-header { font-size: 14px; flex-wrap: wrap; }
            .guideline-section ul { padding-left: 20px; }
            .guideline-section li { font-size: 13px; }
            .tab-button { padding: 3px 8px; font-size: 12px; }
            .nva-copy-key-btn { padding: 3px 10px; font-size: 12px; }
        }

        @media (max-width: 400px) {
            .nva-expand-btn .btn-text { display: none; }
            .nva-expand-btn::before { content: '📖 View'; }
            .nva-expand-btn.expanded::before { content: '📕 Hide'; }
            .nva-alert-text .nva-guidelines-link { display: block; margin-top: 4px; }
        }
    `;

    // ============================================
    // MAIN SCRIPT EXECUTION
    // Creates and manages the banner
    // ============================================

    /**
     * Injects CSS styles into the page head
     */
    function injectStyles() {
        const existingStyles = document.getElementById('nva-alert-styles');
        if (existingStyles) existingStyles.remove();

        const styleElement = document.createElement('style');
        styleElement.id = 'nva-alert-styles';
        styleElement.textContent = STYLES;
        document.head.appendChild(styleElement);
    }

    /**
     * Copies the template text to clipboard and shows feedback
     * @param {HTMLElement} triggerElement - The button that was clicked
     * @param {string} feedbackType - 'banner' or 'section'
     */
    function copyTemplateToClipboard(triggerElement, feedbackType) {
        navigator.clipboard.writeText(COPY_TEMPLATE).then(() => {
            showCopyFeedback(triggerElement, feedbackType, true);
        }).catch(() => {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = COPY_TEMPLATE;
            textArea.style.position = 'fixed';
            textArea.style.left = '-9999px';
            textArea.style.top = '-9999px';
            textArea.style.opacity = '0';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
                showCopyFeedback(triggerElement, feedbackType, true);
            } catch (err) {
                showCopyFeedback(triggerElement, feedbackType, false);
            }
            document.body.removeChild(textArea);
        });
    }

    /**
     * Shows visual feedback after copy action
     * @param {HTMLElement} triggerElement - The button that was clicked
     * @param {string} feedbackType - 'banner' or 'section'
     * @param {boolean} success - Whether copy was successful
     */
    function showCopyFeedback(triggerElement, feedbackType, success) {
        if (feedbackType === 'banner') {
            // Wiggle animation on the ticket emoji
            triggerElement.classList.add('clicked');
            setTimeout(() => triggerElement.classList.remove('clicked'), 600);

            // Remove any existing feedback tooltip
            const existing = triggerElement.querySelector('.nva-copy-feedback');
            if (existing) existing.remove();

            // Create tooltip on the LEFT side of the 🎫 button
            const feedback = document.createElement('span');
            feedback.className = 'nva-copy-feedback' + (success ? '' : ' error');
            feedback.textContent = success ? '✓ Template Copied!' : '✗ Copy Failed';
            feedback.classList.add('show');
            triggerElement.appendChild(feedback);

            setTimeout(() => {
                if (feedback.parentNode) feedback.remove();
            }, 1500);

        } else if (feedbackType === 'section') {
            const originalText = triggerElement.textContent;
            if (success) {
                triggerElement.textContent = '✓ Copied!';
                triggerElement.classList.add('copied');
            } else {
                triggerElement.textContent = '✗ Failed';
            }
            setTimeout(() => {
                triggerElement.textContent = originalText;
                triggerElement.classList.remove('copied');
            }, 1800);
        }
    }

    /**
     * Creates the banner HTML structure
     * @returns {HTMLElement} The banner element
     */
    function createBanner() {
        const banner = document.createElement('div');
        banner.id = 'nva-alert-banner';
        banner.className = 'blinking';

        banner.innerHTML = `
            <div class="nva-banner-main">
                <div class="nva-banner-message">
                    <span class="nva-alert-icon">🚨</span>
                    <span class="nva-alert-text">
                        <strong>NVA Alert:</strong> Verify all ticket details against
                        <span class="nva-guidelines-link" id="nva-guidelines-trigger" role="button" tabindex="0">"Ticket Handling Guidelines"</span>
                        before submitting
                    </span>
                </div>
                <div class="nva-banner-actions">
                    <button class="nva-copy-ticket-btn" id="nva-copy-template-banner" title="Copy ticket template to clipboard" aria-label="Copy ticket template">🎫</button>
                    <button class="nva-expand-btn" id="nva-expand-btn" aria-expanded="false" aria-controls="nva-guidelines-section">
                        <span class="btn-text">📖 View Guidelines</span>
                        <span class="nva-arrow">▼</span>
                    </button>
                    <button class="nva-close-btn" id="nva-close-btn" title="Close Banner" aria-label="Close notification banner">×</button>
                </div>
            </div>
            <div class="nva-guidelines-expanded" id="nva-guidelines-section" aria-hidden="true">
                <div class="nva-guidelines-content">
                    ${GUIDELINES_CONTENT}
                </div>
            </div>
        `;

        return banner;
    }

    /**
     * Creates a spacer element to push page content down
     * @returns {HTMLElement} The spacer element
     */
    function createSpacer() {
        const spacer = document.createElement('div');
        spacer.id = 'nva-banner-spacer';
        return spacer;
    }

    /**
     * Updates the spacer height based on banner size
     * @param {HTMLElement} banner - The banner element
     * @param {HTMLElement} spacer - The spacer element
     */
    function updateSpacerHeight(banner, spacer) {
        if (banner && spacer) {
            const bannerHeight = banner.offsetHeight;
            spacer.style.height = bannerHeight + 'px';
        }
    }

    /**
     * Stops the blinking animation after specified duration (9 seconds)
     * @param {HTMLElement} banner - The banner element
     */
    function stopBlinkingAfterDelay(banner) {
        setTimeout(() => {
            if (banner && document.body.contains(banner)) {
                banner.classList.remove('blinking');
                banner.classList.add('static');
            }
        }, CONFIG.blinkDuration);
    }

    /**
     * Toggles the expanded guidelines section
     * @param {HTMLElement} banner - The banner element
     * @param {HTMLElement} spacer - The spacer element
     */
    function toggleGuidelines(banner, spacer) {
        const expandBtn = document.getElementById('nva-expand-btn');
        const guidelinesSection = document.getElementById('nva-guidelines-section');

        if (!expandBtn || !guidelinesSection) return;

        const isExpanded = guidelinesSection.classList.contains('show');
        const btnText = expandBtn.querySelector('.btn-text');

        if (isExpanded) {
            // Collapse
            guidelinesSection.classList.remove('show');
            guidelinesSection.setAttribute('aria-hidden', 'true');
            expandBtn.classList.remove('expanded');
            expandBtn.setAttribute('aria-expanded', 'false');
            if (btnText) btnText.textContent = '📖 View Guidelines';
        } else {
            // Expand
            guidelinesSection.classList.add('show');
            guidelinesSection.setAttribute('aria-hidden', 'false');
            expandBtn.classList.add('expanded');
            expandBtn.setAttribute('aria-expanded', 'true');
            if (btnText) btnText.textContent = '📕 Hide Guidelines';
        }

        // Update spacer height after transition completes
        setTimeout(() => updateSpacerHeight(banner, spacer), 550);
    }

    /**
     * Sets up event listeners for banner interactions
     * @param {HTMLElement} banner - The banner element
     * @param {HTMLElement} spacer - The spacer element
     */
    function setupEventListeners(banner, spacer) {
        const closeBtn = document.getElementById('nva-close-btn');
        const expandBtn = document.getElementById('nva-expand-btn');
        const guidelinesLink = document.getElementById('nva-guidelines-trigger');
        const copyBannerBtn = document.getElementById('nva-copy-template-banner');
        const copySectionBtn = document.getElementById('nva-copy-template-section');

        // Close button functionality
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                banner.classList.add('closing');

                setTimeout(() => {
                    if (banner && banner.parentNode) banner.remove();
                    if (spacer && spacer.parentNode) spacer.remove();
                    const styles = document.getElementById('nva-alert-styles');
                    if (styles) styles.remove();
                }, 400);
            });
        }

        // Expand/Collapse button functionality
        if (expandBtn) {
            expandBtn.addEventListener('click', () => toggleGuidelines(banner, spacer));
        }

        // Guidelines link in the message (also triggers expand)
        if (guidelinesLink) {
            guidelinesLink.addEventListener('click', () => toggleGuidelines(banner, spacer));
            guidelinesLink.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleGuidelines(banner, spacer);
                }
            });
        }

        // Banner copy button (🎫 emoji) — copies template to clipboard
        if (copyBannerBtn) {
            copyBannerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                copyTemplateToClipboard(copyBannerBtn, 'banner');
            });
        }

        // Section 4 copy button (keyboard "Copy" key) — copies template to clipboard
        if (copySectionBtn) {
            copySectionBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                copyTemplateToClipboard(copySectionBtn, 'section');
            });
        }

        // Update spacer on window resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => updateSpacerHeight(banner, spacer), 100);
        });

        // Initial spacer height update (after banner renders)
        requestAnimationFrame(() => {
            setTimeout(() => updateSpacerHeight(banner, spacer), 100);
            setTimeout(() => updateSpacerHeight(banner, spacer), 500);
        });
    }

    /**
     * Removes any existing banner (cleanup)
     */
    function cleanupExistingBanner() {
        const existingBanner = document.getElementById('nva-alert-banner');
        const existingSpacer = document.getElementById('nva-banner-spacer');
        const existingStyles = document.getElementById('nva-alert-styles');

        if (existingBanner) existingBanner.remove();
        if (existingSpacer) existingSpacer.remove();
        if (existingStyles) existingStyles.remove();
    }

    /**
     * Main initialization function
     * Runs when the script loads - ALWAYS shows banner (no session storage)
     */
    function init() {
        // Clean up any existing banner first
        cleanupExistingBanner();

        // Inject styles
        injectStyles();

        // Create banner and spacer elements
        const banner = createBanner();
        const spacer = createSpacer();

        // Insert elements into the page
        if (document.body.firstChild) {
            document.body.insertBefore(spacer, document.body.firstChild);
            document.body.insertBefore(banner, spacer);
        } else {
            document.body.appendChild(banner);
            document.body.appendChild(spacer);
        }

        // Setup interactions
        setupEventListeners(banner, spacer);

        // Stop blinking after 9 seconds
        stopBlinkingAfterDelay(banner);

        // Log for debugging
        console.log('%c[NVA Alert Banner] v3.2 Initialized', 'color: #F59E0B; font-weight: bold; font-size: 14px;');
        console.log('%cCurated by ' + CONFIG.creditName, 'color: #D97706; font-style: italic;');
        console.log('URL:', window.location.href);
    }

    // ============================================
    // SCRIPT INITIALIZATION
    // Wait for DOM to be ready, then initialize
    // ============================================

    /**
     * Safely initialize the script
     */
    function safeInit() {
        try {
            init();
        } catch (error) {
            console.error('[NVA Alert Banner] Initialization error:', error);
        }
    }

    // Initialize based on document ready state
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', safeInit);
    } else {
        // DOM is already ready - use small delay to ensure page is stable
        setTimeout(safeInit, 100);
    }

    // ============================================
    // SPA NAVIGATION HANDLER
    // Re-initialize on dynamic page navigation
    // ============================================
    let lastUrl = location.href;

    const observer = new MutationObserver(() => {
        const currentUrl = location.href;
        if (currentUrl !== lastUrl) {
            lastUrl = currentUrl;

            // Check if new URL matches our patterns (all 9 domains/paths)
            const matchPatterns = [
                'sim.amazon.com/issues/create',
                't.corp.amazon.com/create',
                't.corp.amazon.com/quicklink',
                'tt.amazon.com/quicklink',
                'issues.amazon.com/issues/create'
            ];

            const shouldShow = matchPatterns.some(pattern => currentUrl.includes(pattern));

            if (shouldShow) {
                // Small delay for page to settle
                setTimeout(safeInit, 500);
            }
        }
    });

    observer.observe(document.body, {
        subtree: true,
        childList: true
    });

})();