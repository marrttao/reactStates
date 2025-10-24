import React from 'react';
import logo from './logo.svg';
import './App.css';
import Mood from './components/Mood.jsx';

export default function App() {
	return (
		<div className="App">
			<header className="App-header">
				<img src={logo} className="App-logo" alt="logo" />
				<h1>Welcome to the Mood Tracker</h1>
			</header>
			<main className="App-main">
				<Mood />
			</main>
		</div>
	);
}