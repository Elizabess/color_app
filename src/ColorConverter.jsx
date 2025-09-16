// src/ColorConverter.jsx
import React, { useState } from 'react';

const ColorConverter = () => {
    const [hex, setHex] = useState('');
    const [rgb, setRgb] = useState('');
    const [error, setError] = useState('');

    const handleChange = (event) => {
        const value = event.target.value;
        setHex(value);

        // Проверка на правильность формата HEX
        if (/^#([0-9A-Fa-f]{6}|[0-9A-Fa-f]{3})$/.test(value)) {
            setError('');
            // Конвертация HEX в RGB
            const rgbValue = hexToRgb(value);
            setRgb(rgbValue);
            document.body.style.backgroundColor = rgbValue; // Меняем цвет фона
        } else {
            setRgb('');
            if (value.length === 7) {
                setError('Ошибка: Неправильный формат цвета HEX');
            } else {
                setError('');
            }
        }
    };

    const hexToRgb = (hex) => {
        let r = 0, g = 0, b = 0;

        // Если формат 3-значный, преобразуем в 6-значный
        if (hex.length === 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else {
            r = parseInt(hex[1] + hex[2], 16);
            g = parseInt(hex[3] + hex[4], 16);
            b = parseInt(hex[5] + hex[6], 16);
        }

        return rgb(`${r}`, `${g}`, `${b}`);
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Конвертер HEX в RGB</h1>
            <input 
                type="text" 
                value={hex} 
                onChange={handleChange} 
                placeholder="#RRGGBB" 
                maxLength="7"
            />
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {rgb && <p>RGB: {rgb}</p>}
        </div>
    );
};

export default ColorConverter;
