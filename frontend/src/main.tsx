import React,{lazy} from 'react';
import type {ReactNode} from 'react';
import ReactDOM from 'react-dom/client';
import {HashRouter,Link,Route,Routes} from 'react-router-dom';
import {ServiceProvider} from './context';
import Layout from './layouts/Layout';
import Home from './pages/Home';
const Predict=lazy(()=>import('./pages/Predict'));
const Dashboard=lazy(()=>import('./pages/Dashboard'));
const Settings=lazy(()=>import('./pages/Settings'));
const Research=lazy(()=>import('./pages/Research'));
const Result=lazy(()=>import('./pages/Result'));
const About=lazy(()=>import('./pages/About'));
import './styles.css';
class ErrorBoundary extends React.Component<{children:ReactNode},{failed:boolean}>{state={failed:false};static getDerivedStateFromError(){return {failed:true};}render(){if(this.state.failed)return <main className="container page-space"><h1>The workspace could not render.</h1><p>No prediction is assumed. Reload the page, then reconnect to the local service to check your jobs.</p><button className="button primary" onClick={()=>location.reload()}>Reload workspace</button></main>;return this.props.children;}}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><ErrorBoundary><HashRouter><ServiceProvider><Routes><Route element={<Layout/>}><Route index element={<Home/>}/><Route path="about" element={<About/>}/><Route path="predict" element={<Predict/>}/><Route path="dashboard" element={<Dashboard/>}/><Route path="settings" element={<Settings/>}/><Route path="research" element={<Research/>}/><Route path="methodology" element={<Research methodology/>}/><Route path="predictions/:id" element={<Result/>}/><Route path="*" element={<div className="container page-space"><h1>This page is not here.</h1><Link className="button primary" to="/">Return home</Link></div>}/></Route></Routes></ServiceProvider></HashRouter></ErrorBoundary></React.StrictMode>);
