// Configuration for all particles sections
const particlesConfigs = {
  home: {
      "particles": {
          "number": {
              "value": 150,
              "density": {
                  "enable": true,
                  "value_area": 1200
              }
          },
          "color": {
              "value": "#52489C"
          },
          "shape": {
              "type": "circle"
          },
          "opacity": {
              "value": 0.5,
              "random": true,
              "anim": {
                  "enable": true,
                  "speed": 1,
                  "opacity_min": 0.1,
                  "sync": false
              }
          },
          "size": {
              "value": 4,
              "random": true,
              "anim": {
                  "enable": true,
                  "speed": 5,
                  "size_min": 0.5,
                  "sync": false
              }
          },
          "line_linked": {
              "enable": true,
              "distance": 150,
              "color": "#52489C",
              "opacity": 0.3,
              "width": 1.5
          },
          "move": {
              "enable": true,
              "speed": 6,
              "direction": "none",
              "random": true,
              "straight": false,
              "out_mode": "out",
              "bounce": false
          }
      },
      "interactivity": {
          "detect_on": "canvas",
          "events": {
              "onhover": {
                  "enable": true,
                  "mode": "grab"
              },
              "onclick": {
                  "enable": true,
                  "mode": "push"
              }
          },
          "modes": {
              "grab": {
                  "distance": 200,
                  "line_linked": {
                      "opacity": 0.5
                  }
              },
              "push": {
                  "particles_nb": 6
              }
          }
      },
      "retina_detect": true
  },
  about: {
      "particles": {
          "number": {
              "value": 100,
              "density": {
                  "enable": true,
                  "value_area": 1000
              }
          },
          "color": {
              "value": "#6c63ff"
          },
          "shape": {
              "type": "polygon",
              "polygon": {
                  "nb_sides": 6
              }
          },
          "opacity": {
              "value": 0.3,
              "random": true
          },
          "size": {
              "value": 3,
              "random": true
          },
          "line_linked": {
              "enable": true,
              "distance": 120,
              "color": "#6c63ff",
              "opacity": 0.2,
              "width": 1
          },
          "move": {
              "enable": true,
              "speed": 3,
              "direction": "top",
              "random": true,
              "straight": false,
              "out_mode": "out"
          }
      },
      "interactivity": {
          "detect_on": "canvas",
          "events": {
              "onhover": {
                  "enable": true,
                  "mode": "repulse"
              }
          },
          "modes": {
              "repulse": {
                  "distance": 100
              }
          }
      }
  },
  skills: {
      "particles": {
          "number": {
              "value": 120,
              "density": {
                  "enable": true,
                  "value_area": 800
              }
          },
          "color": {
              "value": "#ff6584"
          },
          "shape": {
              "type": "triangle"
          },
          "opacity": {
              "value": 0.4,
              "random": true
          },
          "size": {
              "value": 2.5,
              "random": true
          },
          "line_linked": {
              "enable": false
          },
          "move": {
              "enable": true,
              "speed": 4,
              "direction": "none",
              "random": true,
              "straight": false,
              "out_mode": "bounce"
          }
      }
  },
  contact: {
      "particles": {
          "number": {
              "value": 80,
              "density": {
                  "enable": true,
                  "value_area": 600
              }
          },
          "color": {
              "value": "#36d1dc"
          },
          "shape": {
              "type": "star",
              "polygon": {
                  "nb_sides": 5
              }
          },
          "opacity": {
              "value": 0.3,
              "random": true
          },
          "size": {
              "value": 3,
              "random": true
          },
          "line_linked": {
              "enable": true,
              "distance": 100,
              "color": "#36d1dc",
              "opacity": 0.2,
              "width": 1
          },
          "move": {
              "enable": true,
              "speed": 2,
              "direction": "none",
              "random": true,
              "straight": false,
              "out_mode": "out"
          }
      },
      "interactivity": {
          "detect_on": "canvas",
          "events": {
              "onhover": {
                  "enable": true,
                  "mode": "bubble"
              }
          },
          "modes": {
              "bubble": {
                  "distance": 150,
                  "size": 8,
                  "duration": 2
              }
          }
      }
  }
};

// Initialize all particles
document.addEventListener('DOMContentLoaded', function() {
  // Initialize particles for each section
  Object.keys(particlesConfigs).forEach(section => {
      const containerId = `particles-${section}`;
      const container = document.getElementById(containerId);
      
      if (container) {
          // Create canvas element
          const canvas = document.createElement('canvas');
          canvas.className = 'particles-js-canvas-el';
          canvas.style.width = '100%';
          canvas.style.height = '100%';
          container.appendChild(canvas);
          
          // Initialize particles
          particlesJS(containerId, particlesConfigs[section]);
      }
  });
});