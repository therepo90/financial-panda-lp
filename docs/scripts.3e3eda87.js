// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles
parcelRequire = (function (modules, cache, entry, globalName) {
  // Save the require from previous bundle to this closure if any
  var previousRequire = typeof parcelRequire === 'function' && parcelRequire;
  var nodeRequire = typeof require === 'function' && require;

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire = typeof parcelRequire === 'function' && parcelRequire;
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error('Cannot find module \'' + name + '\'');
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = cache[name] = new newRequire.Module(name);

      modules[name][0].call(module.exports, localRequire, module, module.exports, this);
    }

    return cache[name].exports;

    function localRequire(x){
      return newRequire(localRequire.resolve(x));
    }

    function resolve(x){
      return modules[name][1][x] || x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [function (require, module) {
      module.exports = exports;
    }, {}];
  };

  var error;
  for (var i = 0; i < entry.length; i++) {
    try {
      newRequire(entry[i]);
    } catch (e) {
      // Save first error but execute all entries
      if (!error) {
        error = e;
      }
    }
  }

  if (entry.length) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(entry[entry.length - 1]);

    // CommonJS
    if (typeof exports === "object" && typeof module !== "undefined") {
      module.exports = mainExports;

    // RequireJS
    } else if (typeof define === "function" && define.amd) {
     define(function () {
       return mainExports;
     });

    // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }

  // Override the current require with this new one
  parcelRequire = newRequire;

  if (error) {
    // throw error from earlier, _after updating parcelRequire_
    throw error;
  }

  return newRequire;
})({"imtx":[function(require,module,exports) {
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var all = function (selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  };

  // Menu on phones and the list of other apps
  var toggler = document.querySelector('.navbar-toggler');
  var menu = document.getElementById('menu');
  var setMenu = function (open) {
    menu.classList.toggle('show', open);
    toggler.setAttribute('aria-expanded', String(open));
  };
  toggler.addEventListener('click', function () {
    setMenu(!menu.classList.contains('show'));
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  var appsButton = document.querySelector('.my-apps-link');
  var apps = document.getElementById('myAppsDropdown');
  var setApps = function (open) {
    apps.hidden = !open;
    appsButton.setAttribute('aria-expanded', String(open));
  };
  appsButton.addEventListener('click', function () {
    setApps(apps.hidden);
  });
  document.querySelector('.my-apps-close').addEventListener('click', function () {
    setApps(false);
  });

  // Sections appear and numbers count up when they are scrolled to
  var count = function (el) {
    var end = Number(el.dataset.count);
    var start = performance.now();
    var step = function (now) {
      var p = Math.min(1, (now - start) / 1400);
      el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      seen.unobserve(entry.target);
      entry.target.classList.add('seen');
      if (!calm) all('[data-count]', entry.target).forEach(count);
    });
  }, {
    threshold: 0.12
  });
  all('.reveal').forEach(function (el) {
    seen.observe(el);
  });

  // A film is downloaded only when its frame is on the screen, and it stops when the frame leaves it
  var play = function (body) {
    var video = body.querySelector('video');
    if (!video.src) video.src = video.dataset.src;
    video.play().then(function () {
      body.classList.add('playing');
    }).catch(function () {
      body.classList.remove('playing');
    });
  };
  var pause = function (body) {
    body.querySelector('video').pause();
    body.classList.remove('playing');
  };
  var films = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) pause(entry.target);else if (!calm && !entry.target.dataset.stopped) play(entry.target);
    });
  }, {
    threshold: 0.35
  });
  all('.screen-body').forEach(function (body) {
    films.observe(body);
    body.querySelector('.screen-toggle').addEventListener('click', function () {
      var stop = body.classList.contains('playing');
      if (stop) {
        body.dataset.stopped = '1';
        pause(body);
      } else {
        delete body.dataset.stopped;
        play(body);
      }
    });
  });

  // Tabs: click or arrow keys
  all('[data-tabs]').forEach(function (box) {
    var tabs = all('[role=tab]', box);
    var show = function (index) {
      tabs.forEach(function (tab, i) {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        document.getElementById(tab.getAttribute('aria-controls')).hidden = i !== index;
      });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        show(i);
      });
      tab.addEventListener('keydown', function (e) {
        var move = {
          ArrowRight: 1,
          ArrowLeft: -1
        }[e.key];
        if (!move) return;
        var next = (i + move + tabs.length) % tabs.length;
        show(next);
        tabs[next].focus();
      });
    });
    show(0);
  });

  // News: the slider hides those with a weaker score
  all('[data-inbox]').forEach(function (box) {
    var slider = box.querySelector('input');
    var update = function () {
      var min = Number(slider.value);
      var left = all('li', box).filter(function (li) {
        var out = Number(li.dataset.score) < min;
        li.classList.toggle('out', out);
        return !out;
      });
      box.querySelector('output').textContent = '±' + min;
      box.querySelector('.inbox-none').hidden = left.length > 0;
    };
    slider.addEventListener('input', update);
    update();
  });

  // Insiders: the switch removes the noise
  all('[data-trades]').forEach(function (box) {
    var input = box.querySelector('input');
    var update = function () {
      box.classList.toggle('filtered', input.checked);
    };
    input.addEventListener('change', update);
    update();
  });

  // The app in the banner leans towards the cursor
  var tilt = document.querySelector('.tilt');
  if (!calm && window.matchMedia('(hover: hover) and (min-width: 992px)').matches) {
    document.querySelector('.hero').addEventListener('mousemove', function (e) {
      tilt.style.setProperty('--ry', ((e.clientX / window.innerWidth - 0.5) * 12 - 3).toFixed(2) + 'deg');
      tilt.style.setProperty('--rx', ((0.5 - e.clientY / window.innerHeight) * 7).toFixed(2) + 'deg');
    });
  }
})();
},{}]},{},["imtx"], null)