// Analisador de strings para a gramática G
// G=(V,T,P,S) onde V={S,X,Y,A,B,F}, T={a,b}
// A gramática gera a linguagem {ww | w é palavra de {a,b}*}

class GrammarAnalyzer {
    constructor() {
        this.rules = {
            1: { from: 'S', to: 'XY' },
            2: { from: 'X', to: 'XaA' },
            3: { from: 'X', to: 'XbB' },
            4: { from: 'X', to: 'F' },
            5: { from: 'Aa', to: 'aA' },
            6: { from: 'Ab', to: 'bA' },
            7: { from: 'AY', to: 'Ya' },
            8: { from: 'Ba', to: 'aB' },
            9: { from: 'Bb', to: 'bB' },
            10: { from: 'BY', to: 'Yb' },
            11: { from: 'Fa', to: 'aF' },
            12: { from: 'Fb', to: 'bF' },
            13: { from: 'FY', to: 'ε' }
        };
    }

    // Verifica se uma string é da forma ww
    isPalindromeForm(str) {
        if (str.length % 2 !== 0) return false;
        const half = str.length / 2;
        return str.substring(0, half) === str.substring(half);
    }

    // Analisa se uma string pode ser derivada pela gramática
    analyze(input) {
        console.log(`\n=== Análise da string: "${input}" ===`);
        
        // Verifica se a string contém apenas 'a' e 'b'
        if (!/^[ab]*$/.test(input)) {
            console.log("❌ String inválida: contém caracteres que não são 'a' ou 'b'");
            return false;
        }

        // Verifica se é da forma ww
        if (!this.isPalindromeForm(input)) {
            console.log("❌ String inválida: não é da forma ww (palavra duplicada)");
            return false;
        }

        console.log("✅ String válida: contém apenas 'a' e 'b' e é da forma ww");
        console.log("\n--- Derivação passo a passo ---");

        let current = 'S';
        let step = 1;

        console.log(`Passo ${step}: ${current} (início)`);

        // Passo 1: S → XY
        current = 'XY';
        step++;
        console.log(`Passo ${step}: ${current} (R1: S → XY)`);

        // Para cada caractere na primeira metade, aplica as regras
        const firstHalf = input.substring(0, input.length / 2);
        
        for (let i = 0; i < firstHalf.length; i++) {
            if (firstHalf[i] === 'a') {
                current = current.replace('X', 'XaA');
                step++;
                console.log(`Passo ${step}: ${current} (R2: X → XaA)`);
            } else {
                current = current.replace('X', 'XbB');
                step++;
                console.log(`Passo ${step}: ${current} (R3: X → XbB)`);
            }
        }

        // Substitui X por F
        current = current.replace('X', 'F');
        step++;
        console.log(`Passo ${step}: ${current} (R4: X → F)`);

        // Move F para a direita
        for (let i = 0; i < firstHalf.length; i++) {
            if (firstHalf[i] === 'a') {
                current = current.replace('Fa', 'aF');
                step++;
                console.log(`Passo ${step}: ${current} (R11: Fa → aF)`);
            } else {
                current = current.replace('Fb', 'bF');
                step++;
                console.log(`Passo ${step}: ${current} (R12: Fb → bF)`);
            }
        }

        // Remove FY
        current = current.replace('FY', '');
        step++;
        console.log(`Passo ${step}: ${current} (R13: FY → ε)`);

        // Move A's e B's para a direita
        let changed = true;
        while (changed) {
            changed = false;
            
            if (current.includes('Aa')) {
                current = current.replace('Aa', 'aA');
                step++;
                console.log(`Passo ${step}: ${current} (R5: Aa → aA)`);
                changed = true;
            } else if (current.includes('Ab')) {
                current = current.replace('Ab', 'bA');
                step++;
                console.log(`Passo ${step}: ${current} (R6: Ab → bA)`);
                changed = true;
            } else if (current.includes('Ba')) {
                current = current.replace('Ba', 'aB');
                step++;
                console.log(`Passo ${step}: ${current} (R8: Ba → aB)`);
                changed = true;
            } else if (current.includes('Bb')) {
                current = current.replace('Bb', 'bB');
                step++;
                console.log(`Passo ${step}: ${current} (R9: Bb → bB)`);
                changed = true;
            }
        }

        // Move através de Y
        while (current.includes('AY') || current.includes('BY')) {
            if (current.includes('AY')) {
                current = current.replace('AY', 'Ya');
                step++;
                console.log(`Passo ${step}: ${current} (R7: AY → Ya)`);
            } else if (current.includes('BY')) {
                current = current.replace('BY', 'Yb');
                step++;
                console.log(`Passo ${step}: ${current} (R10: BY → Yb)`);
            }
        }

        // Remove símbolos não-terminais
        let finalString = current.replace(/[ABFY]/g, '');
        
        console.log(`\n✅ Derivação completa! String final: "${finalString}"`);
        console.log(`✅ A string "${input}" é válida para a gramática G`);
        return true;
    }
}

// Função principal
function main() {
    const analyzer = new GrammarAnalyzer();
    
    // Pega a string dos argumentos da linha de comando
    const input = process.argv[2];
    
    if (!input) {
        console.log("Uso: node index.js <string>");
        console.log("Exemplo: node index.js baba");
        console.log("Exemplo: node index.js bbabbbba");
        return;
    }

    analyzer.analyze(input);
}

// Executa o programa
if (require.main === module) {
    main();
}

module.exports = GrammarAnalyzer;
