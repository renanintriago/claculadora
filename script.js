// Función para agregar valores a la pantalla
function appendToDisplay(value) {
    const display = document.getElementById('result');
    display.value += value;
}

// Función para limpiar la pantalla
function clearDisplay() {
    document.getElementById('result').value = '';
}

// Función para eliminar el último carácter
function backspace() {
    const display = document.getElementById('result');
    display.value = display.value.slice(0, -1);
}

// Función para calcular el resultado
function calculate() {
    const display = document.getElementById('result');
    try {
        // Reemplazar el símbolo de división para evaluación
        let expression = display.value.replace(/÷/g, '/');
        
        // Validar expresión vacía
        if (!expression) {
            display.value = '';
            return;
        }
        
        // Validar expresión que termina con operador
        if (/[\+\-\*\/]$/.test(expression)) {
            display.value = 'Error: Expresión incompleta';
            return;
        }
        
        // Evaluar la expresión
        let result = eval(expression);
        
        // Manejar división por cero
        if (!isFinite(result)) {
            display.value = 'Error: División por cero';
            return;
        }
        
        // Mostrar resultado con máximo 10 decimales
        display.value = parseFloat(result.toFixed(10));
    } catch (error) {
        display.value = 'Error: Expresión inválida';
    }
}
