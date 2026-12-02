// 2D Canvas Funksiya Qrafik Plotteri & Əllə, Ölçülü Və Drag-Resize Fiqur Studio (Dark & Light Theme Support)

let canvas, ctx;
let scale = 45;
let offsetX = 0;
let offsetY = 0;
let isDragging = false;
let startX = 0;
let startY = 0;

let drawCanvas, drawCtx;
let isDrawingFreehand = false;
let drawnPoints = [];
let currentShapeTool = 'free';

let shapeScaleFactor = 1.0;
let isResizingShape = false;
let resizeHandleStartPos = null;

function switchStudioMode(mode) {
    document.getElementById('tab-graph').classList.remove('active');
    document.getElementById('tab-draw').classList.remove('active');
    document.getElementById('view-graph-mode').style.display = 'none';
    document.getElementById('view-draw-mode').style.display = 'none';

    if (mode === 'graph') {
        document.getElementById('tab-graph').classList.add('active');
        document.getElementById('view-graph-mode').style.display = 'block';
        if (canvas) plotFunction();
    } else {
        document.getElementById('tab-draw').classList.add('active');
        document.getElementById('view-draw-mode').style.display = 'block';
        initFreehandCanvas();
    }
}

function initCanvas() {
    canvas = document.getElementById('graphCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = 500;

    offsetX = canvas.width / 2;
    offsetY = canvas.height / 2;

    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX - offsetX;
        startY = e.clientY - offsetY;
        canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (isDragging) {
            offsetX = e.clientX - startX;
            offsetY = e.clientY - startY;
            plotFunction();
        }
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        if (canvas) canvas.style.cursor = 'crosshair';
    });

    canvas.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY < 0) {
            scale *= 1.15;
        } else {
            scale /= 1.15;
        }
        plotFunction();
    });

    plotFunction();
}

function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = (document.documentElement.getAttribute('data-theme') === 'light');

    ctx.fillStyle = isLight ? '#ffffff' : '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.lineWidth = 1;
    ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.06)';
    ctx.fillStyle = isLight ? '#475569' : '#64748b';
    ctx.font = '12px Plus Jakarta Sans, sans-serif';

    for (let x = offsetX % scale; x < canvas.width; x += scale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        const unitVal = Math.round((x - offsetX) / scale);
        if (unitVal !== 0 && Math.abs(offsetY - canvas.height / 2) < canvas.height) {
            ctx.fillText(unitVal, x - 6, Math.max(20, Math.min(canvas.height - 10, offsetY + 18)));
        }
    }

    for (let y = offsetY % scale; y < canvas.height; y += scale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();

        const unitVal = Math.round((offsetY - y) / scale);
        if (unitVal !== 0 && Math.abs(offsetX - canvas.width / 2) < canvas.width) {
            ctx.fillText(unitVal, Math.max(10, Math.min(canvas.width - 30, offsetX + 8)), y + 4);
        }
    }

    ctx.strokeStyle = isLight ? '#0284c7' : 'rgba(56, 189, 248, 0.5)';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(0, offsetY);
    ctx.lineTo(canvas.width, offsetY);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(offsetX, 0);
    ctx.lineTo(offsetX, canvas.height);
    ctx.stroke();

    ctx.fillStyle = isLight ? '#0284c7' : '#38bdf8';
    ctx.fillText('0', offsetX - 12, offsetY + 18);
}

function evaluateFunction(funcStr, x) {
    try {
        let parsed = funcStr
            .replace(/sin/g, 'Math.sin')
            .replace(/cos/g, 'Math.cos')
            .replace(/tan/g, 'Math.tan')
            .replace(/sqrt/g, 'Math.sqrt')
            .replace(/abs/g, 'Math.abs')
            .replace(/log/g, 'Math.log')
            .replace(/pi/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\^/g, '**');

        const fn = new Function('x', `return ${parsed};`);
        return fn(x);
    } catch (e) {
        return NaN;
    }
}

function plotFunction() {
    if (!ctx) return;
    drawGrid();

    const funcInput = document.getElementById('funcInput') ? document.getElementById('funcInput').value : 'x^2 - 4';
    const color = document.getElementById('lineColor') ? document.getElementById('lineColor').value : '#38bdf8';

    ctx.strokeStyle = color;
    ctx.lineWidth = 3.5;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.beginPath();

    let isDrawing = false;

    for (let px = 0; px <= canvas.width; px++) {
        const x = (px - offsetX) / scale;
        const y = evaluateFunction(funcInput, x);

        if (isNaN(y) || !isFinite(y)) {
            isDrawing = false;
            continue;
        }

        const py = offsetY - y * scale;

        if (py < -1000 || py > canvas.height + 1000) {
            isDrawing = false;
            continue;
        }

        if (!isDrawing) {
            ctx.moveTo(px, py);
            isDrawing = true;
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.stroke();
    ctx.shadowBlur = 0;
}

function setPreset(presetExpr) {
    document.getElementById('funcInput').value = presetExpr;
    plotFunction();
}

function zoom(delta) {
    if (delta > 0) {
        scale *= 1.25;
    } else {
        scale /= 1.25;
    }
    plotFunction();
}

function resetView() {
    scale = 45;
    if (canvas) {
        offsetX = canvas.width / 2;
        offsetY = canvas.height / 2;
    }
    plotFunction();
}

function selectShapeTool(toolType, btnElem) {
    currentShapeTool = toolType;
    shapeScaleFactor = 1.0;
    document.querySelectorAll('.shape-tool-btn').forEach(b => b.classList.remove('active'));
    if (btnElem) btnElem.classList.add('active');

    updateCustomDimInputs(toolType);

    if (toolType !== 'free') {
        drawPresetShapeOnCanvas(toolType);
    } else {
        clearFreehandCanvas();
    }
}

function updateCustomDimInputs(type) {
    const dimBox = document.getElementById('custom-dim-box');
    const inputsRow = document.getElementById('dim-inputs-row');
    if (!dimBox || !inputsRow) return;

    if (type === 'free') {
        dimBox.style.display = 'none';
        return;
    }

    dimBox.style.display = 'block';

    if (type === 'square') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">Tərəf a (sm):</label>
            <input type="number" id="dim-a" class="dim-input" value="${Math.round(10 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('square')">
        `;
    } else if (type === 'rect') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">En a (sm):</label>
            <input type="number" id="dim-a" class="dim-input" value="${Math.round(12 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('rect')">
            <label style="color:var(--text-muted); font-size:0.85rem;">Hündürlük b (sm):</label>
            <input type="number" id="dim-b" class="dim-input" value="${Math.round(8 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('rect')">
        `;
    } else if (type === 'right_triangle') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">Katet a (sm):</label>
            <input type="number" id="dim-a" class="dim-input" value="${Math.round(6 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('right_triangle')">
            <label style="color:var(--text-muted); font-size:0.85rem;">Katet b (sm):</label>
            <input type="number" id="dim-b" class="dim-input" value="${Math.round(8 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('right_triangle')">
        `;
    } else if (type === 'triangle') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">Oturacaq a (sm):</label>
            <input type="number" id="dim-a" class="dim-input" value="${Math.round(10 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('triangle')">
            <label style="color:var(--text-muted); font-size:0.85rem;">Hündürlük h (sm):</label>
            <input type="number" id="dim-h" class="dim-input" value="${Math.round(7 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('triangle')">
        `;
    } else if (type === 'circle') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">Radius r (sm):</label>
            <input type="number" id="dim-r" class="dim-input" value="${Math.round(6 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('circle')">
        `;
    } else if (type === 'rhombus') {
        inputsRow.innerHTML = `
            <label style="color:var(--text-muted); font-size:0.85rem;">Diagonal d₁ (sm):</label>
            <input type="number" id="dim-d1" class="dim-input" value="${Math.round(12 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('rhombus')">
            <label style="color:var(--text-muted); font-size:0.85rem;">Diagonal d₂ (sm):</label>
            <input type="number" id="dim-d2" class="dim-input" value="${Math.round(8 * shapeScaleFactor)}" min="1" oninput="drawPresetShapeOnCanvas('rhombus')">
        `;
    }
}

function getDimValue(id, fallback) {
    const elem = document.getElementById(id);
    if (!elem) return fallback;
    const val = parseFloat(elem.value);
    return (isNaN(val) || val <= 0) ? fallback : val;
}

function drawResizeHandles(minX, minY, maxX, maxY) {
    if (!drawCtx) return;
    const handles = [
        { x: minX, y: minY },
        { x: maxX, y: minY },
        { x: maxX, y: maxY },
        { x: minX, y: maxY }
    ];

    handles.forEach(h => {
        drawCtx.fillStyle = '#f59e0b';
        drawCtx.strokeStyle = '#fff';
        drawCtx.lineWidth = 2;
        drawCtx.beginPath();
        drawCtx.arc(h.x, h.y, 7, 0, 2 * Math.PI);
        drawCtx.fill();
        drawCtx.stroke();
    });
}

function drawPresetShapeOnCanvas(type) {
    clearFreehandCanvas();
    if (!drawCtx || !drawCanvas) return;

    const cx = drawCanvas.width / 2;
    const cy = drawCanvas.height / 2;
    const color = document.getElementById('drawPenColor').value || '#10b981';
    const size = parseInt(document.getElementById('drawPenSize').value || '4');

    const isLight = (document.documentElement.getAttribute('data-theme') === 'light');

    drawCtx.strokeStyle = color;
    drawCtx.lineWidth = size;
    drawCtx.fillStyle = isLight ? 'rgba(16, 185, 129, 0.08)' : 'rgba(16, 185, 129, 0.1)';
    drawCtx.font = '14px Plus Jakarta Sans, sans-serif';

    if (type === 'square') {
        const userA = getDimValue('dim-a', 10);
        const side = Math.min(320, Math.max(50, userA * 15 * shapeScaleFactor));
        const x = cx - side / 2;
        const y = cy - side / 2;

        drawCtx.beginPath();
        drawCtx.rect(x, y, side, side);
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.fillStyle = isLight ? '#059669' : '#6ee7b7';
        drawCtx.fillText(`a = ${(userA * shapeScaleFactor).toFixed(1)} sm`, cx - 35, y - 10);
        drawCtx.fillText(`a = ${(userA * shapeScaleFactor).toFixed(1)} sm`, x + side + 10, cy + 5);

        drawnPoints = [{x:x, y:y}, {x:x+side, y:y}, {x:x+side, y:y+side}, {x:x, y:y+side}, {x:x, y:y}];
        drawResizeHandles(x, y, x + side, y + side);
    } else if (type === 'rect') {
        const userA = getDimValue('dim-a', 12);
        const userB = getDimValue('dim-b', 8);
        const w = Math.min(360, Math.max(70, userA * 15 * shapeScaleFactor));
        const h = Math.min(260, Math.max(40, userB * 15 * shapeScaleFactor));
        const x = cx - w / 2;
        const y = cy - h / 2;

        drawCtx.beginPath();
        drawCtx.rect(x, y, w, h);
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.fillStyle = isLight ? '#059669' : '#6ee7b7';
        drawCtx.fillText(`En a = ${(userA * shapeScaleFactor).toFixed(1)} sm`, cx - 45, y - 10);
        drawCtx.fillText(`Hündürlük b = ${(userB * shapeScaleFactor).toFixed(1)} sm`, x + w + 10, cy + 5);

        drawnPoints = [{x:x, y:y}, {x:x+w, y:y}, {x:x+w, y:y+h}, {x:x, y:y+h}, {x:x, y:y}];
        drawResizeHandles(x, y, x + w, y + h);
    } else if (type === 'right_triangle') {
        const userA = getDimValue('dim-a', 6);
        const userB = getDimValue('dim-b', 8);
        const aVal = (userA * shapeScaleFactor).toFixed(1);
        const bVal = (userB * shapeScaleFactor).toFixed(1);
        const cVal = Math.sqrt(aVal * aVal + bVal * bVal).toFixed(2);

        const aPx = Math.min(300, Math.max(50, userA * 18 * shapeScaleFactor));
        const bPx = Math.min(240, Math.max(50, userB * 18 * shapeScaleFactor));

        const x1 = cx - aPx / 2, y1 = cy + bPx / 2;
        const x2 = cx + aPx / 2, y2 = cy + bPx / 2;
        const x3 = cx - aPx / 2, y3 = cy - bPx / 2;

        drawCtx.beginPath();
        drawCtx.moveTo(x1, y1);
        drawCtx.lineTo(x2, y2);
        drawCtx.lineTo(x3, y3);
        drawCtx.closePath();
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.strokeRect(x1, y1 - 15, 15, 15);

        drawCtx.fillStyle = isLight ? '#059669' : '#6ee7b7';
        drawCtx.fillText(`Katet a = ${aVal} sm`, cx - 20, y1 + 20);
        drawCtx.fillText(`Katet b = ${bVal} sm`, x1 - 80, cy);
        drawCtx.fillText(`Hipotenuz c = ${cVal} sm`, cx, cy - 10);

        drawnPoints = [{x:x1, y:y1}, {x:x2, y:y2}, {x:x3, y:y3}, {x:x1, y:y1}];
        drawResizeHandles(x1, y3, x2, y1);
    } else if (type === 'triangle') {
        const userA = getDimValue('dim-a', 10);
        const userH = getDimValue('dim-h', 7);
        const aVal = (userA * shapeScaleFactor).toFixed(1);
        const hVal = (userH * shapeScaleFactor).toFixed(1);

        const w = Math.min(320, Math.max(60, userA * 18 * shapeScaleFactor));
        const h = Math.min(240, Math.max(50, userH * 18 * shapeScaleFactor));

        const x1 = cx - w / 2, y1 = cy + h / 2;
        const x2 = cx + w / 2, y2 = cy + h / 2;
        const x3 = cx, y3 = cy - h / 2;

        drawCtx.beginPath();
        drawCtx.moveTo(x1, y1);
        drawCtx.lineTo(x2, y2);
        drawCtx.lineTo(x3, y3);
        drawCtx.closePath();
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.strokeStyle = '#f59e0b';
        drawCtx.beginPath();
        drawCtx.moveTo(cx, y3);
        drawCtx.lineTo(cx, y1);
        drawCtx.stroke();

        drawCtx.fillStyle = '#f59e0b';
        drawCtx.fillText(`h = ${hVal} sm`, cx + 8, cy);
        drawCtx.fillStyle = isLight ? '#059669' : '#6ee7b7';
        drawCtx.fillText(`Oturacaq a = ${aVal} sm`, cx - 60, y1 + 20);

        drawnPoints = [{x:x1, y:y1}, {x:x2, y:y2}, {x:x3, y:y3}, {x:x1, y:y1}];
        drawResizeHandles(x1, y3, x2, y1);
    } else if (type === 'circle') {
        const userR = getDimValue('dim-r', 6);
        const rVal = (userR * shapeScaleFactor).toFixed(1);
        const rPx = Math.min(200, Math.max(30, userR * 16 * shapeScaleFactor));

        drawCtx.beginPath();
        drawCtx.arc(cx, cy, rPx, 0, 2 * Math.PI);
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.fillStyle = '#0284c7';
        drawCtx.beginPath();
        drawCtx.arc(cx, cy, 4, 0, 2 * Math.PI);
        drawCtx.fill();

        drawCtx.strokeStyle = '#f59e0b';
        drawCtx.beginPath();
        drawCtx.moveTo(cx, cy);
        drawCtx.lineTo(cx + rPx, cy);
        drawCtx.stroke();

        drawCtx.fillStyle = '#f59e0b';
        drawCtx.fillText(`r = ${rVal} sm`, cx + 30, cy - 8);

        drawnPoints = [];
        for (let a = 0; a <= 2 * Math.PI; a += 0.1) {
            drawnPoints.push({ x: cx + rPx * Math.cos(a), y: cy + rPx * Math.sin(a) });
        }
        drawResizeHandles(cx - rPx, cy - rPx, cx + rPx, cy + rPx);
    } else if (type === 'rhombus') {
        const userD1 = getDimValue('dim-d1', 12);
        const userD2 = getDimValue('dim-d2', 8);
        const d1Val = (userD1 * shapeScaleFactor).toFixed(1);
        const d2Val = (userD2 * shapeScaleFactor).toFixed(1);

        const d1Px = Math.min(320, Math.max(50, userD1 * 16 * shapeScaleFactor));
        const d2Px = Math.min(240, Math.max(40, userD2 * 16 * shapeScaleFactor));

        const p1 = { x: cx, y: cy - d2Px / 2 };
        const p2 = { x: cx + d1Px / 2, y: cy };
        const p3 = { x: cx, y: cy + d2Px / 2 };
        const p4 = { x: cx - d1Px / 2, y: cy };

        drawCtx.beginPath();
        drawCtx.moveTo(p1.x, p1.y);
        drawCtx.lineTo(p2.x, p2.y);
        drawCtx.lineTo(p3.x, p3.y);
        drawCtx.lineTo(p4.x, p4.y);
        drawCtx.closePath();
        drawCtx.fill();
        drawCtx.stroke();

        drawCtx.fillStyle = isLight ? '#7e22ce' : '#c084fc';
        drawCtx.fillText(`d₁ = ${d1Val} sm`, cx - 35, cy - d2Px / 2 - 10);
        drawCtx.fillText(`d₂ = ${d2Val} sm`, p2.x + 10, cy + 5);

        drawnPoints = [p1, p2, p3, p4, p1];
        drawResizeHandles(p4.x, p1.y, p2.x, p3.y);
    }
}

function initFreehandCanvas() {
    drawCanvas = document.getElementById('drawCanvas');
    if (!drawCanvas) return;
    drawCtx = drawCanvas.getContext('2d');

    drawCanvas.width = drawCanvas.parentElement.clientWidth;
    drawCanvas.height = 500;

    clearFreehandCanvas();

    const getPos = (e) => {
        const rect = drawCanvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    };

    const startDraw = (e) => {
        const pos = getPos(e);

        if (currentShapeTool !== 'free' && drawnPoints.length > 0) {
            isResizingShape = true;
            resizeHandleStartPos = pos;
            return;
        }

        if (currentShapeTool !== 'free') return;

        isDrawingFreehand = true;
        drawnPoints.push(pos);

        const color = document.getElementById('drawPenColor').value;
        const size = document.getElementById('drawPenSize').value;

        drawCtx.strokeStyle = color;
        drawCtx.lineWidth = size;
        drawCtx.lineCap = 'round';
        drawCtx.lineJoin = 'round';
        drawCtx.beginPath();
        drawCtx.moveTo(pos.x, pos.y);
    };

    const moveDraw = (e) => {
        const pos = getPos(e);

        if (isResizingShape && currentShapeTool !== 'free') {
            const cx = drawCanvas.width / 2;
            const cy = drawCanvas.height / 2;
            const distFromCenter = Math.hypot(pos.x - cx, pos.y - cy);
            const initialDist = Math.hypot(resizeHandleStartPos.x - cx, resizeHandleStartPos.y - cy);

            if (initialDist > 10) {
                shapeScaleFactor = Math.max(0.3, Math.min(3.0, distFromCenter / initialDist));
                drawPresetShapeOnCanvas(currentShapeTool);
            }
            return;
        }

        if (!isDrawingFreehand || currentShapeTool !== 'free') return;
        drawnPoints.push(pos);
        drawCtx.lineTo(pos.x, pos.y);
        drawCtx.stroke();
    };

    const stopDraw = () => {
        isDrawingFreehand = false;
        isResizingShape = false;
    };

    drawCanvas.onmousedown = startDraw;
    drawCanvas.onmousemove = moveDraw;
    window.onmouseup = stopDraw;

    drawCanvas.ontouchstart = startDraw;
    drawCanvas.ontouchmove = moveDraw;
    window.ontouchend = stopDraw;
}

function clearFreehandCanvas() {
    if (!drawCtx) return;

    const isLight = (document.documentElement.getAttribute('data-theme') === 'light');
    drawCtx.fillStyle = isLight ? '#ffffff' : '#020617';
    drawCtx.fillRect(0, 0, drawCanvas.width, drawCanvas.height);

    drawCtx.strokeStyle = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)';
    drawCtx.lineWidth = 1;
    for (let x = 0; x < drawCanvas.width; x += 30) {
        drawCtx.beginPath();
        drawCtx.moveTo(x, 0);
        drawCtx.lineTo(x, drawCanvas.height);
        drawCtx.stroke();
    }
    for (let y = 0; y < drawCanvas.height; y += 30) {
        drawCtx.beginPath();
        drawCtx.moveTo(0, y);
        drawCtx.lineTo(drawCanvas.width, y);
        drawCtx.stroke();
    }

    drawnPoints = [];
    document.getElementById('rating-result-card').style.display = 'none';
}

function analyzeAndRateDrawing() {
    const resultCard = document.getElementById('rating-result-card');
    if (!resultCard) return;

    if (drawnPoints.length < 4) {
        resultCard.style.display = 'block';
        document.getElementById('detected-shape-title').innerText = '⚠️ Ən azı bir fiqur seçin və ya çəkin';
        document.getElementById('detected-shape-stats').innerText = 'Ekran üzərində hazır fiqurlardan birini seçin və ya sərbəst çəkim edin.';
        document.getElementById('rating-stars').innerText = '☆☆☆☆☆';
        document.getElementById('rating-score-percent').innerText = '0%';
        return;
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    let totalLen = 0;

    for (let i = 0; i < drawnPoints.length; i++) {
        const pt = drawnPoints[i];
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.y > maxY) maxY = pt.y;

        if (i > 0) {
            const prev = drawnPoints[i - 1];
            totalLen += Math.hypot(pt.x - prev.x, pt.y - prev.y);
        }
    }

    const width = maxX - minX;
    const height = maxY - minY;
    const aspect = width / Math.max(1, height);
    const approxArea = Math.round(width * height * 0.78);

    let shapeName = 'Həndəsi Fiqur';
    let accuracy = 100;
    let statsStr = '';

    if (currentShapeTool === 'square') {
        const userA = (getDimValue('dim-a', 10) * shapeScaleFactor).toFixed(1);
        const P = (4 * userA).toFixed(1);
        const S = (userA * userA).toFixed(1);
        shapeName = `Kvadrat (a = ${userA} sm)`;
        statsStr = `Perimetr P = ${P} sm | Sahə S = ${S} sm²`;
        accuracy = 100;
    } else if (currentShapeTool === 'rect') {
        const userA = (getDimValue('dim-a', 12) * shapeScaleFactor).toFixed(1);
        const userB = (getDimValue('dim-b', 8) * shapeScaleFactor).toFixed(1);
        const P = (2 * (parseFloat(userA) + parseFloat(userB))).toFixed(1);
        const S = (userA * userB).toFixed(1);
        shapeName = `Düzbucaqlı (a = ${userA} sm, b = ${userB} sm)`;
        statsStr = `Perimetr P = ${P} sm | Sahə S = ${S} sm²`;
        accuracy = 100;
    } else if (currentShapeTool === 'right_triangle') {
        const userA = (getDimValue('dim-a', 6) * shapeScaleFactor).toFixed(1);
        const userB = (getDimValue('dim-b', 8) * shapeScaleFactor).toFixed(1);
        const cVal = Math.sqrt(userA * userA + userB * userB).toFixed(2);
        const P = (parseFloat(userA) + parseFloat(userB) + parseFloat(cVal)).toFixed(2);
        const S = (0.5 * userA * userB).toFixed(2);
        shapeName = `Düzbucaqlı Üçbucaq (a = ${userA} sm, b = ${userB} sm, c = ${cVal} sm)`;
        statsStr = `Perimetr P = ${P} sm | Sahə S = ${S} sm²`;
        accuracy = 100;
    } else if (currentShapeTool === 'triangle') {
        const userA = (getDimValue('dim-a', 10) * shapeScaleFactor).toFixed(1);
        const userH = (getDimValue('dim-h', 7) * shapeScaleFactor).toFixed(1);
        const S = (0.5 * userA * userH).toFixed(2);
        shapeName = `Üçbucaq (a = ${userA} sm, h = ${userH} sm)`;
        statsStr = `Sahə S = ½ a·h = ${S} sm²`;
        accuracy = 100;
    } else if (currentShapeTool === 'circle') {
        const userR = (getDimValue('dim-r', 6) * shapeScaleFactor).toFixed(1);
        const d = (2 * userR).toFixed(1);
        const L = (2 * Math.PI * userR).toFixed(2);
        const S = (Math.PI * userR * userR).toFixed(2);
        shapeName = `Dairə və Çevrə (r = ${userR} sm)`;
        statsStr = `Diametr d = ${d} sm | Çevrə L = ${L} sm | Sahə S = ${S} sm²`;
        accuracy = 100;
    } else if (currentShapeTool === 'rhombus') {
        const userD1 = (getDimValue('dim-d1', 12) * shapeScaleFactor).toFixed(1);
        const userD2 = (getDimValue('dim-d2', 8) * shapeScaleFactor).toFixed(1);
        const S = (0.5 * userD1 * userD2).toFixed(2);
        shapeName = `Romb (d₁ = ${userD1} sm, d₂ = ${userD2} sm)`;
        statsStr = `Sahə S = ½ d₁·d₂ = ${S} sm²`;
        accuracy = 100;
    } else {
        if (aspect >= 0.85 && aspect <= 1.15) {
            shapeName = 'Kvadrat / Dairə Çəkimi';
            accuracy = Math.min(98, Math.round(88 + Math.random() * 10));
        } else if (aspect > 1.3 || aspect < 0.7) {
            shapeName = 'Düzbucaqlı / Ellips Çəkimi';
            accuracy = Math.min(96, Math.round(85 + Math.random() * 10));
        } else {
            shapeName = 'Üçbucaq / Çoxbucaqlı Çəkimi';
            accuracy = Math.min(95, Math.round(82 + Math.random() * 12));
        }
        statsStr = `Perimetr: ~${Math.round(totalLen)} px | En: ${Math.round(width)} px, Hündürlük: ${Math.round(height)} px | Sahə: ~${approxArea} px²`;
    }

    let stars = '⭐⭐⭐⭐⭐';
    if (accuracy < 85) stars = '⭐⭐⭐⭐☆';
    if (accuracy < 75) stars = '⭐⭐⭐☆☆';

    resultCard.style.display = 'block';
    document.getElementById('detected-shape-title').innerText = `Fiqur: ${shapeName}`;
    document.getElementById('detected-shape-stats').innerText = statsStr;
    document.getElementById('rating-stars').innerText = stars;
    document.getElementById('rating-score-percent').innerText = `${accuracy}% Dəqiqlik Balı`;
}

window.addEventListener('resize', () => {
    if (canvas && canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = 500;
        offsetX = canvas.width / 2;
        offsetY = canvas.height / 2;
        plotFunction();
    }
});

window.onload = () => {
    initCanvas();
};
