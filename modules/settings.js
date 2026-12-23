import { TRAINING_PARAMS, formatSecondsToPace, parsePaceToSeconds } from './paceZones.js';

// Personal race goals (dropdown). Splits sum to the stated total.
export const GOALS = {
    finish:  { label: '完賽優先', total: '完賽', swim: '1:50:00', bike: '7:00:00', run: '5:00:00', transition: '0:15:00' },
    sub13:   { label: 'Sub-13', total: '12:55:00', swim: '1:40:00', bike: '6:30:00', run: '4:30:00', transition: '0:15:00' },
    sub12:   { label: 'Sub-12', total: '11:57:00', swim: '1:34:00', bike: '6:14:00', run: '3:59:00', transition: '0:10:00' },
    goal1145:{ label: '11:45 A目標', total: '11:45:00', swim: '1:30:00', bike: '6:05:00', run: '3:58:00', transition: '0:12:00' },
    goal1130:{ label: '11:30 挑戰', total: '11:30:00', swim: '1:27:00', bike: '5:58:00', run: '3:53:00', transition: '0:12:00' }
};

export const DEFAULT_GOAL_KEY = 'goal1145';

export function getGoal() {
    const saved = localStorage.getItem('userGoal');
    const key = saved && GOALS[saved] ? saved : DEFAULT_GOAL_KEY;
    return { key, ...GOALS[key] };
}

export function applyGoalDisplay() {
    const goal = getGoal();
    const goalSelect = document.getElementById('userGoal');
    if (goalSelect) goalSelect.value = goal.key;
    const displayGoal = document.getElementById('displayGoal');
    if (displayGoal) displayGoal.textContent = goal.label;
    const summary = document.getElementById('raceGoalSummary');
    if (summary) {
        summary.textContent = `目標 ${goal.label}（${goal.total}）：游泳 3.8km ${goal.swim}｜T1+T2 ${goal.transition}｜自行車 180km ${goal.bike}｜跑步 42.2km ${goal.run}`;
    }
    return goal;
}

// Save user settings to localStorage and refresh workouts
export function saveUserSettings() {
    const ftpInput = document.getElementById('userFTP');
    const runPaceInput = document.getElementById('userRunPace');
    const swimCSSInput = document.getElementById('userSwimCSS');
    const goalSelect = document.getElementById('userGoal');

    if (goalSelect && GOALS[goalSelect.value]) {
        localStorage.setItem('userGoal', goalSelect.value);
    }
    if (ftpInput.value) {
        localStorage.setItem('userFTP', ftpInput.value);
        TRAINING_PARAMS.FTP = parseInt(ftpInput.value);
    }
    if (runPaceInput.value) {
        localStorage.setItem('userRunPace', runPaceInput.value);
        TRAINING_PARAMS.MARATHON_PACE_SEC = parsePaceToSeconds(runPaceInput.value);
    }
    if (swimCSSInput.value) {
        localStorage.setItem('userSwimCSS', swimCSSInput.value);
        TRAINING_PARAMS.CSS_SEC = parsePaceToSeconds(swimCSSInput.value);
    }

    // Update banner display values
    const displayFTP = document.getElementById('displayFTP');
    const displayRunPace = document.getElementById('displayRunPace');
    const displayCSS = document.getElementById('displayCSS');

    if (displayFTP) displayFTP.textContent = TRAINING_PARAMS.FTP;
    if (displayRunPace) displayRunPace.textContent = formatSecondsToPace(TRAINING_PARAMS.MARATHON_PACE_SEC);
    if (displayCSS) displayCSS.textContent = formatSecondsToPace(TRAINING_PARAMS.CSS_SEC);
    const goal = applyGoalDisplay();

    // Hide settings panel
    const panel = document.getElementById('settingsPanel');
    if (panel) panel.style.display = 'none';

    // Show confirmation message
    const msgEl = document.getElementById('settingsSavedMessage');
    if (msgEl) {
        msgEl.innerHTML = `✓ 設定已儲存！<br><small>目標: ${goal.label} | FTP: ${TRAINING_PARAMS.FTP}W | 馬拉松配速: ${formatSecondsToPace(TRAINING_PARAMS.MARATHON_PACE_SEC)}/km | CSS: ${formatSecondsToPace(TRAINING_PARAMS.CSS_SEC)}/100m</small>`;
        msgEl.classList.add('show');
        setTimeout(() => msgEl.classList.remove('show'), 5000);
    }

    console.log('Settings saved:', TRAINING_PARAMS);
}

// Toggle settings panel visibility
export function toggleSettingsPanel() {
    const panel = document.getElementById('settingsPanel');
    if (panel) {
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
    }
}

// Update settings display on page load
export function updateSettingsDisplay() {
    const ftpInput = document.getElementById('userFTP');
    const runPaceInput = document.getElementById('userRunPace');
    const swimCSSInput = document.getElementById('userSwimCSS');

    if (ftpInput) ftpInput.value = TRAINING_PARAMS.FTP;
    if (runPaceInput) runPaceInput.value = formatSecondsToPace(TRAINING_PARAMS.MARATHON_PACE_SEC);
    if (swimCSSInput) swimCSSInput.value = formatSecondsToPace(TRAINING_PARAMS.CSS_SEC);

    const displayFTP = document.getElementById('displayFTP');
    const displayRunPace = document.getElementById('displayRunPace');
    const displayCSS = document.getElementById('displayCSS');

    if (displayFTP) displayFTP.textContent = TRAINING_PARAMS.FTP;
    if (displayRunPace) displayRunPace.textContent = formatSecondsToPace(TRAINING_PARAMS.MARATHON_PACE_SEC);
    if (displayCSS) displayCSS.textContent = formatSecondsToPace(TRAINING_PARAMS.CSS_SEC);
    applyGoalDisplay();
}
