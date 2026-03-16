const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    /* Brand */
    --brand:       #C2410C;
    --brand2:      #EA580C;
    --brand-light: #FFF7ED;
    --brand-mid:   #FFEDD5;
    --accent:      #B45309;
    --gold:        #D97706;

    /* Surfaces */
    --bg:       #FAFAF9;
    --surface:  #FFFFFF;
    --surface2: #F5F5F4;

    /* Borders */
    --border:  #E7E5E4;
    --border2: #D6D3D1;

    /* Text */
    --text:  #1C1917;
    --text2: #57534E;
    --text3: #A8A29E;

    /* Semantic */
    --success: #16A34A;
    --warning: #D97706;
    --danger:  #DC2626;
    --info:    #2563EB;

    /* Elevation */
    --shadow:    0 1px 3px rgba(0,0,0,.08), 0 1px 2px rgba(0,0,0,.06);
    --shadow-md: 0 4px 16px rgba(0,0,0,.10), 0 2px 6px rgba(0,0,0,.06);
    --shadow-lg: 0 10px 40px rgba(0,0,0,.12);

    /* Radii */
    --r:    14px;
    --r-sm: 8px;
    --r-lg: 20px;
  }

  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #D6D3D1; border-radius: 99px; }
  ::-webkit-scrollbar-thumb:hover { background: #A8A29E; }

  button { font-family: inherit; cursor: pointer; }
  input, select, textarea { font-family: inherit; }

  .serif { font-family: 'Instrument Serif', serif; }

  /* ── Responsive sidebar / layout ── */
  @media (min-width: 1024px) {
    .sidebar    { transform: translateX(0) !important; }
    .main-wrap  { margin-left: 232px !important; }
    .hide-lg    { display: none !important; }
    .show-lg    { display: block !important; }
  }
  @media (max-width: 640px) {
    .sidebar    { max-width: 290px !important; }
    .mobile-hide{ display: none !important; }
  }
`;

export default globalStyles;
