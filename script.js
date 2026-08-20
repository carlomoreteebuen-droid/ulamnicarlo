function adoboShow() {
    const adoboDiv = document.getElementById('adoboCon');
    const hideSelection = document.getElementById('selectR');

    if (adoboDiv.style.display === 'none' || adoboDiv.style.display === ''){
        adoboDiv.style.display = 'block';
        hideSelection.style.display = 'none';

    }else{
        adoboDiv.style.display = 'none';
        hideSelection.style.display = 'flex';
    }
}

function lumpiaShow() {
    const piangDiv = document.getElementById('piangLokan');
    const hideSelection = document.getElementById('selectR');

    if (piangDiv.style.display === 'none' || piangDiv.style.display === ''){
        piangDiv.style.display = 'block';
        hideSelection.style.display = 'none';

    }else{
        piangDiv.style.display = 'none';
        hideSelection.style.display = 'flex';
    }
}

function nuggetShow() {
    const nuggetsDiv = document.getElementById('chickenNug');
    const hideSelection = document.getElementById('selectR');

    if (nuggetsDiv.style.display === 'none' || nuggetsDiv.style.display === ''){
        nuggetsDiv.style.display = 'block';
        hideSelection.style.display = 'none';

    }else{
        nuggetsDiv.style.display = 'none';
        hideSelection.style.display = 'flex';
    }
}


function showSelection() {
    const selectionShow = document.getElementById('selectR');
    const hideAdobo = document.getElementById('adoboCon');
    const hideLumpia = document.getElementById('piangLokan');
    const hideNugget = document.getElementById('chickenNug');

    if (selectionShow.style.display === 'none' || selectionShow.style.display === ''){
        selectionShow.style.display = 'flex';
        hideAdobo.style.display = 'none';
        hideLumpia.style.display = 'none';
        hideNugget.style.display = 'none';
    }else{
        selectionShow.style.display = 'none';
        hideAdobo.style.display = 'block';
        hideLumpia.style.display = 'block';
        hideNugget.style.display = 'block';
    }
}