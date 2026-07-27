<<<<<<< HEAD
# Modern Calculator Web Application

A visually stunning, high-fidelity, responsive Calculator Web Application built using semantic HTML5, modern CSS3 variables/grid, and modular Vanilla JavaScript.

## Features

-   **Premium Glassmorphic UI**: Beautiful blue/purple gradient calculator body with high-contrast, translucent glass display. Includes two organic background glow spheres that float behind the card for maximum depth.
-   **Mathematical Precision**: Fully custom expression parser supporting:
    -   ➕ Addition (`+`)
    -   ➖ Subtraction (`-`)
    -   ✖ Multiplication (`*`)
    -   ➗ Division (`/`)
    -   📊 Percentage (`%`):
        -   **Binary usage**: `200 % 10` calculates to `20` (10% of 200).
        -   **Unary usage**: `50 %` evaluates to `0.5`.
-   **Robust Error Handling**:
    -   Prevents multiple decimal points in a single number (e.g. `12.5.5` is blocked).
    -   Prevents consecutive operators together (e.g. typing `+` after `*` will replace the older operator).
    -   Displays user-friendly error messages like `Cannot divide by 0` or standard `Error` messages for mathematically incomplete inputs.
-   **Full Keyboard Support**:
    -   `0-9` for digits.
    -   `.` for decimal divider.
    -   `+`, `-`, `*`, `/`, `%` for mathematical operations.
    -   `Enter` or `=` to evaluate calculation.
    -   `Backspace` to delete the last digit.
    -   `Delete` or `Escape` for All Clear (`AC`).
    -   Visual feedback keys trigger the active button visual press state on the screen when pressed on the keyboard.
-   **Fully Responsive & Fluid**: Optimizes padding, fonts, sizes, and border-radius smoothly for mobile screen widths, making it highly portable.

## Folder Structure

```text
calculator/
│
├── index.html     # Semantic structure and elements layout
├── style.css      # CSS variables, grid, glassmorphic layout & click animations
├── script.js      # Custom tokenization, precedence parsing, UI updates, keyboard bindings
└── README.md      # Project overview and instruction documentation
```

## Running Locally

To run this application:
1. Open the folder `calculator/` on your computer.
2. Double-click the `index.html` file to launch it directly in your web browser.
3. Or run it using a local developer server (such as Live Server in VS Code, or python `python -m http.server`).
=======
# calculator
>>>>>>> 676ac258d6775659755789768fbb3b5714e3e8f0
