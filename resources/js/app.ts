// Titik masuk. Setiap halaman dirender server (Blade); modul di sini hanya menambah interaksi dan gerak.
import './features/actions';
import './features/catalog';
import './features/orders';
import './features/partners';
import './features/sessions';
import './features/settings';
import './features/storefront';
import { bindActions } from './features/actions';
import { startInteractions } from './interactions';
import { startLists } from './lib/live';
import { toast } from './lib/ui';
import { startVisits } from './lib/visit';
import { startMotion } from './motion';

startInteractions();
startLists();
startVisits();
bindActions();
startMotion();

const flashed = document.getElementById('flash-toast');
if (flashed) toast(JSON.parse(flashed.textContent!));
