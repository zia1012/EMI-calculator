import { EmiCalculator } from './components/EmiCalculator';

export default function App() {
  return (
    <main className="app">
      <header className="app__header">
        <h1>EMI Calculator</h1>
        <p>Work out your monthly loan payment and the total interest you'll pay.</p>
      </header>
      <EmiCalculator />
      <footer className="app__footer">
        EMI = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> − 1)
      </footer>
    </main>
  );
}
