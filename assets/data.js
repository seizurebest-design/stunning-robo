/* ============================================================
   RoboMind, verified Bangladesh component catalogue & project data
   Stock & prices checked from public store listings, Jan 2027.
   ============================================================ */

window.KITGHOR = (() => {
  const SHOPS = {
    roboticsbd: { name: 'RoboticsBD', city: 'Uttara, Dhaka', url: 'https://store.roboticsbd.com/' },
    robonexbd:  { name: 'RoboNexBD', city: 'Rajshahi, Nationwide COD', url: 'https://robonexbd.com/shop/' },
    electromart:{ name: 'ElectroMartBD', city: 'Dhaka, Nationwide COD', url: 'https://electromartbd.bd/' },
    play:       { name: 'Google Play', city: 'Android app', url: 'https://play.google.com/store/search?q=Arduino%20Bluetooth%20Controller&c=apps' }
  };

  // Every offer below comes from a live product/category listing checked in Jan 2027.
  const PARTS = {
    uno: {
      id: 'uno', name: 'Arduino Uno R3', short: 'The brain',
      icon: 'arduino', category: 'Controller',
      projects: ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'],
      note: 'ATmega328P, 14 digital I/O, 6 PWM, USB cable included',
      offers: [
        { shop: 'roboticsbd', label: 'Uno R3 High-Quality', price: 939, stock: 'In stock', qty: 587, url: 'https://store.roboticsbd.com/development-boards/94-8-arduino-uno-r3-robotics-bangladesh.html' },
        { shop: 'roboticsbd', label: 'Uno R3 Standard Edition', price: 604, stock: 'In stock', qty: 423, url: 'https://store.roboticsbd.com/development-boards/2335-arduino-uno-r3-robotics-bangladesh.html' },
        { shop: 'robonexbd', label: 'Uno R3 Compatible + USB', price: 560, stock: 'In stock', qty: 4, url: 'https://robonexbd.com/product/uno-r3-usb-cable/' },
        { shop: 'electromart', label: 'Uno R3 SMD Version', price: 520, stock: 'In stock', qty: null, url: 'https://electromartbd.bd/arduino-uno-r3-bangladesh' }
      ]
    },
    l298n: {
      id: 'l298n', name: 'L298N Motor Driver', short: 'The muscle',
      icon: 'driver', category: 'Motor driver',
      projects: ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'],
      note: 'Dual H-bridge, 2A peak/channel, built-in 5V regulator',
      offers: [
        { shop: 'roboticsbd', label: 'L298N Dual H-Bridge', price: 195, stock: 'In stock', qty: 361, url: 'https://store.roboticsbd.com/motor-driver/376-l298n-h-bridge-dual-motor-driver-stepper-motor-driver-robotics-bangladesh.html' },
        { shop: 'robonexbd', label: 'L298N Dual H-Bridge', price: 195, stock: 'In stock', qty: 3, url: 'https://robonexbd.com/product/l298n-motor-driver/' },
        { shop: 'electromart', label: 'L298N Motor Driver Module', price: 200, stock: 'In stock', qty: null, url: 'https://electromartbd.bd/l298n-motor-driver-module-bd' }
      ]
    },
    chassis: {
      id: 'chassis', name: '2WD Chassis + 2 Motors + Wheels', short: 'The body',
      icon: 'chassis', category: 'Mechanics',
      projects: ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'],
      note: 'RBD-0259 includes the acrylic base, two BO gear motors, wheels, caster, encoder disks and a 4×AA holder. Batteries are not included. RBD-2902 is drive-only and needs a separate base.',
      offers: [
        { shop: 'roboticsbd', label: '2WD Complete Platform (RBD-0259; holder included)', price: 650, stock: 'In stock', qty: 61, complete: true, url: 'https://store.roboticsbd.com/robot-platform-chassis-Bangladesh/259-2wd-wheel-drive-mobile-robot-platform-chassis-robotics-bangladesh.html' },
        { shop: 'roboticsbd', label: '2WD Drive Kit Only (RBD-2902; no acrylic base)', price: 600, stock: 'In stock', qty: 150, complete: false, url: 'https://store.roboticsbd.com/robot-platform-chassis-Bangladesh/2902-2wd-robotics-platform-chassis-kit-robotics-bangladesh.html' }
      ]
    },
    battery: {
      id: 'battery', name: 'AA NiMH Cell (buy 4)', short: 'Four cells for the holder',
      icon: 'battery', category: 'Power',
      projects: ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'],
      note: 'Single-cell listing. Buy four 1.2V NiMH cells for the 4×AA holder included with the RBD-0259 chassis. Use a NiMH charger and do not mix cell brands or chemistries.',
      offers: [
        { shop: 'roboticsbd', label: '1.2V AA NiMH Cell (RBD-1320; single cell)', price: 65, stock: 'In stock', qty: 15, url: 'https://store.roboticsbd.com/battery-charger/1320-12v-aa-ni-mh-3800mah-rechargeable-battery-robotics-bagnladesh.html' },
        { shop: 'roboticsbd', label: 'Doublepow 1.2V AA Cell (RBD-2253; single cell)', price: 205, stock: 'In stock', qty: 75, url: 'https://store.roboticsbd.com/battery-charger/2253-doublepow-12v-aa-1200mah-battery-high-quality-robotics-bangladesh-.html' }
      ]
    },
    jumpers: {
      id: 'jumpers', name: 'Jumper Wires (40 pcs, 20cm)', short: 'The nerves',
      icon: 'wires', category: 'Wiring',
      projects: ['line-follower', 'obstacle-avoidance', 'bluetooth-robot'],
      note: 'Pick Male-to-Female for sensors, Male-to-Male for driver pins',
      offers: [
        { shop: 'roboticsbd', label: 'Jumper Wire 40 pcs Set 20cm', price: 100, stock: 'In stock', qty: 100, url: 'https://store.roboticsbd.com/robotics-parts/31-1-jumper-wire-40-pcs-set-20cm-robotics-bangladesh.html' },
        { shop: 'robonexbd', label: '20cm Male-to-Female Jumper Wires, 40 pcs', price: 100, stock: 'In stock', qty: 14, url: 'https://robonexbd.com/product/jumper-wires-20cm-mf/' }
      ]
    },
    irSensor: {
      id: 'irSensor', name: 'TCRT5000 IR Line Sensor', short: 'Sees black vs white',
      icon: 'irsensor', category: 'Sensor',
      projects: ['line-follower'],
      note: '3.3–5V, digital OUT, ~3mm above floor, LED shows detection',
      offers: [
        { shop: 'roboticsbd', label: 'Infrared Line Track Sensor (RBD-0693)', price: 139, stock: 'In stock', qty: 92, url: 'https://store.roboticsbd.com/sensors/693-infrared-line-track-tracker-follower-sensor-robotics-bangladesh.html' },
        { shop: 'roboticsbd', label: 'TCRT5000 Dual-Channel Sensor', price: 168, stock: 'In stock', qty: 207, url: 'https://store.roboticsbd.com/sensors/2836-tcrt-5000-dual-channel-line-tracking-sensor-robotics-bangladesh.html' }
      ]
    },
    irArray: {
      id: 'irArray', name: 'IR Line Array (optional upgrade)', short: 'Smoother tracking',
      icon: 'irarray', category: 'Sensor',
      projects: ['line-follower'],
      note: 'Optional only. RBD-1207 has five digital channels; RBD-0430 is an eight-channel QTR-8RC clone. The basic build uses two TCRT5000 modules.',
      offers: [
        { shop: 'roboticsbd', label: 'Line Following Sensor 5 Array (RBD-1207)', price: 310, stock: 'In stock', qty: 78, url: 'https://store.roboticsbd.com/sensors/1207-line-following-sensor-5-array-robotics-bangladesh.html' },
        { shop: 'roboticsbd', label: 'Line Follower Sensor 8 Array QTR-8RC Clone (RBD-0430)', price: 305, stock: 'In stock', qty: 102, url: 'https://store.roboticsbd.com/sensors/430-line-follower-sensor-8-array-qtr-8rc-clone-robotics-bangladesh.html' }
      ]
    },
    tcs3200: {
      id: 'tcs3200', name: 'GY-31 TCS3200 Color Sensor', short: 'Color upgrade',
      icon: 'color', category: 'Sensor',
      projects: ['line-follower'],
      note: 'Included because you mentioned TCS3200, it reads colour frequency, not plain IR reflectance. Works, but TCRT5000 is simpler & cheaper for a black line.',
      offers: [
        { shop: 'roboticsbd', label: 'GY-31 TCS3200 Color Sensor (RBD-2341)', price: 650, stock: 'In stock', qty: 21, url: 'https://store.roboticsbd.com/sensors/2341-gy-31-tcs3200-color-sensor-module-robotics-bangladesh.html' }
      ]
    },
    hcsr04: {
      id: 'hcsr04', name: 'HC-SR04 Ultrasonic Sensor', short: 'Measures distance',
      icon: 'ultrasonic', category: 'Sensor',
      projects: ['obstacle-avoidance'],
      note: '2–400cm range, 40kHz, 4 pins (VCC, Trig, Echo, GND)',
      offers: [
        { shop: 'roboticsbd', label: 'Ultrasonic Sonar HC-SR04', price: 98, stock: 'In stock', qty: 163, url: 'https://store.roboticsbd.com/sensors/22-ultrasonic-sensor.html' },
        { shop: 'electromart', label: 'HC-SR04 Ultrasonic Sensor', price: 110, stock: 'In stock', qty: null, url: 'https://electromartbd.bd/hc-sr04-ultrasonic-sensor-bd' },
        { shop: 'robonexbd', label: 'HC-SR04 Distance Sensor (4-Pin)', price: 125, stock: 'In stock', qty: 6, url: 'https://robonexbd.com/product/hc-sr04-ultrasonic-sensor/' }
      ]
    },
    hc05: {
      id: 'hc05', name: 'HC-05 Bluetooth Module', short: 'Talks to your phone',
      icon: 'bluetooth', category: 'Wireless',
      projects: ['bluetooth-robot'],
      note: 'Bluetooth 2.0 + EDR, UART 9600 bps, 10m range, 3.3V logic on RX',
      offers: [
        { shop: 'roboticsbd', label: 'HC-05 Local CSR Chip', price: 349, stock: 'In stock', qty: null, url: 'https://store.roboticsbd.com/bluetooth-robotics-bangladesh/3438-arduino-bluetooth-ble-module-hc-05-local-chip-robotics-bangladesh.html' },
        { shop: 'robonexbd', label: 'HC-05 Bluetooth Module for Arduino', price: 410, stock: 'In stock', qty: null, url: 'https://robonexbd.com/product/bluetooth-module-hc-05-for-arduino/' },
        { shop: 'roboticsbd', label: 'HC-05 Generic CSR (RBD-0905)', price: 380, stock: 'Out of stock', qty: 0, url: 'https://store.roboticsbd.com/electronics-module/905-arduino-bluetooth-module-hc-05-robotics-bangladesh.html' }
      ]
    },
    app: {
      id: 'app', name: 'Android Phone + Bluetooth Terminal App', short: 'Phone + app',
      icon: 'phone', category: 'Software',
      projects: ['bluetooth-robot'],
      note: 'Android smartphone with Bluetooth + Arduino Bluetooth Controller or a serial terminal app; configure it to send F / B / L / R / S',
      offers: [
        { shop: 'play', label: 'Arduino Bluetooth Controller (Google Play)', price: 0, stock: 'Free download', qty: null, url: 'https://play.google.com/store/search?q=Arduino%20Bluetooth%20Controller&c=apps' }
      ]
    },
    kitLfr: {
      id: 'kitLfr', name: 'Complete Line Follower Robot Kit', short: 'All-in-one bundle',
      icon: 'kit', category: 'Bundle',
      projects: ['line-follower'],
      note: 'Uno + L293D shield + 3× IR sensors + TT motors + wheels + 9V battery + track map',
      offers: [
        { shop: 'roboticsbd', label: 'Line Follower Robot Kit (RBD-1187)', price: 2699, stock: 'In stock', qty: 8, url: 'https://store.roboticsbd.com/robotics-parts/1187-line-follower-robot-kit-robotics-bangladesh.html' }
      ]
    },
    kitObs: {
      id: 'kitObs', name: 'Obstacle Avoiding Robot Kit', short: 'All-in-one bundle',
      icon: 'kit', category: 'Bundle',
      projects: ['obstacle-avoidance'],
      note: 'Uno + L298N + HC-SR04 + rechargeable cells + charger + chassis parts',
      offers: [
        { shop: 'roboticsbd', label: 'Obstacle Avoiding Robot Kit (RBD-0127)', price: 2299, stock: 'In stock', qty: 9, url: 'https://store.roboticsbd.com/robotics-parts/127-obstacle-avoiding-robot-kit-bangladesh.html' }
      ]
    }
  };

  const PROJECTS = {
    'line-follower': {
      slug: 'line-follower', num: '01', theme: 'lime',
      title: 'Line Follower Robot',
      tagline: 'Follows a black line on a white surface using infrared sensors.',
      summary: 'Your first autonomous robot. Two IR eyes read the contrast between tape and floor, the Arduino decides which way to steer, and the L298N drives each wheel at a different speed.',
      difficulty: 'Beginner', duration: '2 to 3 hours', level: 'Level 01',
      language: 'Arduino C++',
      libraries: 'None required (built-in analogWrite / digitalRead)',
      stats: { inStock: 'Core parts in stock', est: 2003, pieces: 10 },
      heroStack: ['uno', 'irSensor', 'l298n', 'chassis', 'battery'],
      flow: [
        { icon: 'irsensor', title: 'Sense', label: 'IR reflectance', text: 'Each TCRT5000 shines infrared light down. White floor reflects it (HIGH); black tape absorbs it (LOW). Hold the sensors 2–3 mm above the track.' },
        { icon: 'arduino', title: 'Decide', label: 'if/else → PID', text: 'Start with simple if/else steering. Once that works, switch to a P or PID term: error = left − right, so small drifts get small corrections.' },
        { icon: 'driver', title: 'Act', label: 'Differential drive', text: 'The L298N gets PWM on its EN pins. Slow the inner wheel and speed up the outer wheel to curve smoothly back onto the line.' }
      ],
      parts: [
        { id: 'uno', qty: 1, required: true },
        { id: 'irSensor', qty: 2, required: true },
        { id: 'l298n', qty: 1, required: true },
        { id: 'chassis', qty: 1, required: true },
        { id: 'battery', qty: 4, required: true },
        { id: 'jumpers', qty: 1, required: true },
        { id: 'irArray', qty: 1, required: false },
        { id: 'tcs3200', qty: 1, required: false },
        { id: 'kitLfr', qty: 1, required: false }
      ],
      steps: [
        {
          title: 'Mount the sensors & set the height',
          time: '20 min', icon: 'irsensor',
          body: 'Screw the two IR modules at the front of the chassis, 2–3 mm above the floor, spaced about the width of your black tape. Power both from Arduino 5V + GND. Watch the onboard LEDs: they should light over black tape and turn off over white.',
          pairings: [
            { from: 'IR Left VCC', to: 'Arduino 5V', color: 'red', note: '5V power' },
            { from: 'IR Right VCC', to: 'Arduino 5V', color: 'red', note: 'shared rail' },
            { from: 'IR Left GND', to: 'Arduino GND', color: 'navy', note: 'common ground' },
            { from: 'IR Right GND', to: 'Arduino GND', color: 'navy', note: 'common ground' },
            { from: 'IR Left DOUT', to: 'Arduino D2', color: 'lime', note: 'digital read' },
            { from: 'IR Right DOUT', to: 'Arduino D4', color: 'purple', note: 'digital read' }
          ]
        },
        {
          title: 'Pair the motors to the L298N',
          time: '25 min', icon: 'driver',
          body: 'Solder or twist the TT motor leads and plug them into OUT1/OUT2 and OUT3/OUT4 on the L298N. Connect the 4×AA holder to the L298N motor input and GND. Keep the Uno powered by USB during initial testing, then share GND with the Arduino.',
          pairings: [
            { from: 'Left Motor', to: 'L298N OUT1 / OUT2', color: 'yellow', note: 'left wheel' },
            { from: 'Right Motor', to: 'L298N OUT3 / OUT4', color: 'yellow', note: 'right wheel' },
            { from: '4×AA holder +', to: 'L298N +12V', color: 'red', note: 'motor power' },
            { from: '4×AA holder −', to: 'L298N GND', color: 'navy', note: 'power return' },
            { from: 'L298N GND', to: 'Arduino GND', color: 'navy', note: 'MUST be shared' }
          ]
        },
        {
          title: 'Bridge the control pins',
          time: '15 min', icon: 'wires',
          body: 'Feed the L298N logic pins from Arduino PWM pins so you can vary speed. Pull the ENA / ENB jumpers out first, otherwise the motors run at full speed with no PWM control.',
          pairings: [
            { from: 'Arduino D9 (PWM)', to: 'L298N ENA', color: 'lime', note: 'left speed' },
            { from: 'Arduino D10 (PWM)', to: 'L298N ENB', color: 'lime', note: 'right speed' },
            { from: 'Arduino D6', to: 'L298N IN1', color: 'purple', note: 'left direction' },
            { from: 'Arduino D7', to: 'L298N IN2', color: 'purple', note: 'left direction' },
            { from: 'Arduino D11', to: 'L298N IN3', color: 'yellow', note: 'right direction' },
            { from: 'Arduino D12', to: 'L298N IN4', color: 'yellow', note: 'right direction' }
          ]
        },
        {
          title: 'Upload, calibrate, tune',
          time: '30 min', icon: 'arduino',
          body: 'Open Tools → Serial Monitor to read both sensor values, then place the robot on your track. If it turns the wrong way, swap the D6/D7 logic or flip the left/right sensor pins. Raise Kp gently until it follows curves without oscillating.',
          pairings: [
            { from: 'Arduino USB', to: 'PC, Arduino IDE', color: 'navy', note: 'upload sketch' },
            { from: 'Serial Monitor', to: '9600 baud', color: 'lime', note: 'live sensor readout' }
          ]
        }
      ],
      codeTabs: [
        {
          name: 'Simple if / else', badge: 'Start here',
          desc: 'The clearest way to understand line following: four situations, four actions.',
          code: `// LINE FOLLOWER, simple if/else
// IR sensor: LOW = black line, HIGH = white floor
const int LEFT_IR  = 2;
const int RIGHT_IR = 4;

const int ENA = 9, IN1 = 6, IN2 = 7;   // left motor
const int ENB = 10, IN3 = 11, IN4 = 12; // right motor

void setup() {
  pinMode(LEFT_IR, INPUT);
  pinMode(RIGHT_IR, INPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT);
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  Serial.begin(9600);
}

void forward(int speed) {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, speed); analogWrite(ENB, speed);
}
void turnLeft(int speed) {
  digitalWrite(IN1, LOW);  digitalWrite(IN2, HIGH);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, speed); analogWrite(ENB, speed);
}
void turnRight(int speed) {
  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, LOW);  digitalWrite(IN4, HIGH);
  analogWrite(ENA, speed); analogWrite(ENB, speed);
}

void loop() {
  bool left  = digitalRead(LEFT_IR)  == LOW; // on black
  bool right = digitalRead(RIGHT_IR) == LOW; // on black

  Serial.print("L:"); Serial.print(left);
  Serial.print("  R:"); Serial.println(right);

  if (left && right)      forward(140);   // centered
  else if (left && !right) turnLeft(130); // drifted right
  else if (!left && right) turnRight(130);// drifted left
  else                     forward(90);   // lost line: crawl
  delay(20);
}`
        },
        {
          name: 'Proportional (P)', badge: 'Smoother',
          desc: 'Two sensors give only -1, 0, +1. Add a 5-sensor array (or tune with an array) and a P term for smooth curves.',
          code: `// LINE FOLLOWER, proportional steering (5-sensor array)
// Analog/digital array pins A0..A4 (black = HIGH on most arrays)
const byte SENSOR[5] = {A0, A1, A2, A3, A4};
const int ENA = 9, ENB = 10;
const int IN1 = 6, IN2 = 7, IN3 = 11, IN4 = 12;

float Kp = 22.0;     // tune: 15..40
int baseSpeed = 130; // tune: 100..180

void setup() {
  for (byte i = 0; i < 5; i++) pinMode(SENSOR[i], INPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int weighted = 0, count = 0;
  for (byte i = 0; i < 5; i++) {
    int v = digitalRead(SENSOR[i]);  // 1 = sees black
    weighted += v * (i - 2) * 100;   // -200..+200
    count += v;
  }
  float error = count ? (float)weighted / count : 0;
  float correction = Kp * error / 100.0;

  int leftSpeed  = constrain(baseSpeed + correction, 0, 255);
  int rightSpeed = constrain(baseSpeed - correction, 0, 255);

  digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
  digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  analogWrite(ENA, leftSpeed);
  analogWrite(ENB, rightSpeed);

  Serial.print("error="); Serial.print(error);
  Serial.print("  L="); Serial.print(leftSpeed);
  Serial.print("  R="); Serial.println(rightSpeed);
  delay(15);
}`
        }
      ],
      sim: 'line',
      tips: [
        { q: 'The robot spins in place or turns the wrong way', a: 'Swap IN1↔IN2 on the left motor, or swap the LEFT_IR and RIGHT_IR pin numbers. Also confirm which sensor state means "black", most TCRT5000 modules output LOW on black.' },
        { q: 'It jitters / zig-zags on a straight line', a: 'Lower Kp in the P controller, or reduce baseSpeed. Make sure both sensors sit 2–3 mm from the floor and are level.' },
        { q: 'Motors don’t move at all', a: 'Remove the ENA/ENB jumpers on the L298N if you want PWM control, verify Arduino GND is joined to L298N GND, and check the 4×AA pack voltage with a multimeter.' },
        { q: 'Can I really use a TCS3200 instead?', a: 'Yes, but it is a colour-to-frequency sensor: you count pulses on a digital pin and compare R/G/B reflectance. For a plain black-on-white line, the TCRT5000 IR pair is cheaper, simpler, and far more reliable.' }
      ]
    },

    'obstacle-avoidance': {
      slug: 'obstacle-avoidance', num: '02', theme: 'yellow',
      title: 'Obstacle Avoidance Robot',
      tagline: 'Navigates around obstacles using ultrasonic sensing.',
      summary: 'Give your rover a pair of sonar eyes. It pings 40 kHz sound waves, times the echo, and decides when to stop, reverse, and pivot away from whatever is in front of it.',
      difficulty: 'Intermediate', duration: '3 to 4 hours', level: 'Level 02',
      language: 'Arduino C++',
      libraries: 'NewPing is optional. The core sketch uses pulseIn and needs no library',
      stats: { inStock: 'Core parts in stock', est: 1823, pieces: 9 },
      heroStack: ['uno', 'hcsr04', 'l298n', 'chassis', 'battery'],
      flow: [
        { icon: 'ultrasonic', title: 'Ping', label: '40 kHz burst', text: 'Hold Trig HIGH for 10 µs. The HC-SR04 emits eight 40 kHz pulses and starts timing.' },
        { icon: 'arduino', title: 'Measure', label: 'echo × 0.034 / 2', text: 'Echo stays HIGH for the round trip. Divide microseconds × 0.034 cm/µs by two to get distance in cm.' },
        { icon: 'driver', title: 'Evade', label: 'stop, reverse, pivot', text: 'Below your threshold (say 20 cm), stop both motors, back up briefly, then spin until the path ahead is clear.' }
      ],
      parts: [
        { id: 'uno', qty: 1, required: true },
        { id: 'hcsr04', qty: 1, required: true },
        { id: 'l298n', qty: 1, required: true },
        { id: 'chassis', qty: 1, required: true },
        { id: 'battery', qty: 4, required: true },
        { id: 'jumpers', qty: 1, required: true },
        { id: 'kitObs', qty: 1, required: false }
      ],
      steps: [
        {
          title: 'Mount HC-SR04 at the front',
          time: '20 min', icon: 'ultrasonic',
          body: 'Point the two metal "eyes" straight forward, at least 10 cm above the ground so the floor does not trigger false readings. Leave 2 cm of clearance around the transducers.',
          pairings: [
            { from: 'HC-SR04 VCC', to: 'Arduino 5V', color: 'red', note: 'strictly 5V' },
            { from: 'HC-SR04 GND', to: 'Arduino GND', color: 'navy', note: 'common ground' },
            { from: 'HC-SR04 Trig', to: 'Arduino D9', color: 'yellow', note: 'output ping' },
            { from: 'HC-SR04 Echo', to: 'Arduino D10', color: 'purple', note: 'input echo (5V)' }
          ]
        },
        {
          title: 'Wire the motor driver & shared ground',
          time: '25 min', icon: 'driver',
          body: 'Connect both TT motors to the L298N outputs, the 4×AA holder to the L298N motor input and GND, and run a jumper from L298N GND to Arduino GND. Without that shared ground, the motor noise will corrupt your distance readings.',
          pairings: [
            { from: 'Left Motor', to: 'L298N OUT1 / OUT2', color: 'yellow', note: 'left wheel' },
            { from: 'Right Motor', to: 'L298N OUT3 / OUT4', color: 'yellow', note: 'right wheel' },
            { from: '4×AA holder +', to: 'L298N +12V', color: 'red', note: 'motor supply' },
            { from: 'L298N GND', to: 'Arduino GND', color: 'navy', note: 'critical tie' }
          ]
        },
        {
          title: 'Connect the four logic lines',
          time: '15 min', icon: 'wires',
          body: 'Remove the ENA/ENB jumpers, then connect the direction and enable pins. Keep sensor wires away from motor wires where you can to reduce electrical noise.',
          pairings: [
            { from: 'Arduino D5 (PWM)', to: 'L298N ENA', color: 'lime', note: 'left speed' },
            { from: 'Arduino D6 (PWM)', to: 'L298N ENB', color: 'lime', note: 'right speed' },
            { from: 'Arduino D2 / D3', to: 'L298N IN1 / IN2', color: 'purple', note: 'left direction' },
            { from: 'Arduino D7 / D8', to: 'L298N IN3 / IN4', color: 'purple', note: 'right direction' }
          ]
        },
        {
          title: 'Test ranging, then tune the threshold',
          time: '30 min', icon: 'arduino',
          body: 'Upload a ranging test first and watch Serial Monitor while moving a book toward the sensor. Once the numbers are stable, upload the full avoidance sketch and adjust STOP_DIST and TURN_TIME to match your floor and turning radius.',
          pairings: [
            { from: 'Serial Monitor', to: '9600 baud', color: 'lime', note: 'distance in cm' },
            { from: 'STOP_DIST', to: '20 cm default', color: 'yellow', note: 'tune 15–30 cm' }
          ]
        }
      ],
      codeTabs: [
        {
          name: 'Avoidance loop', badge: 'Core sketch',
          desc: 'Measure distance with pulseIn, then stop, reverse and pivot when something gets close.',
          code: `// OBSTACLE AVOIDANCE ROBOT, HC-SR04 + L298N
const int TRIG = 9, ECHO = 10;
const int ENA = 5, ENB = 6;
const int IN1 = 2, IN2 = 3, IN3 = 7, IN4 = 8;

const int STOP_DIST = 20;    // cm, tune for your robot
const int BASE_SPEED = 140;  // 0..255

void setMotors(int L, int R) {
  // Positive = forward, negative = reverse
  digitalWrite(IN1, L >= 0 ? HIGH : LOW);
  digitalWrite(IN2, L >= 0 ? LOW  : HIGH);
  digitalWrite(IN3, R >= 0 ? HIGH : LOW);
  digitalWrite(IN4, R >= 0 ? LOW  : HIGH);
  analogWrite(ENA, abs(L));
  analogWrite(ENB, abs(R));
}

long readDistanceCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long duration = pulseIn(ECHO, HIGH, 30000); // 30ms timeout
  if (duration == 0) return 999;              // nothing detected
  return duration * 0.034 / 2;                // speed of sound
}

void setup() {
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  long cm = readDistanceCm();
  Serial.print("Distance: "); Serial.print(cm); Serial.println(" cm");

  if (cm < STOP_DIST) {
    setMotors(0, 0);            // stop
    delay(120);
    setMotors(-120, -120);      // back up
    delay(350);
    setMotors(-140, 140);       // pivot in place
    delay(450);
  } else if (cm < STOP_DIST + 12) {
    setMotors(BASE_SPEED - 45, BASE_SPEED); // ease toward obstacle
  } else {
    setMotors(BASE_SPEED, BASE_SPEED);      // cruise
  }
  delay(40);
}`
        },
        {
          name: 'Sweep & choose side', badge: 'Smarter',
          desc: 'With one cheap SG90 servo you can scan left and right, then turn toward the clearer side.',
          code: `// BONUS: scan left / right with an SG90 servo before turning
#include <Servo.h>
Servo scanner;
const int TRIG = 9, ECHO = 10;

long pingCm() {
  digitalWrite(TRIG, LOW);  delayMicroseconds(2);
  digitalWrite(TRIG, HIGH); delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, HIGH, 30000);
  return t ? t * 0.034 / 2 : 999;
}

void setup() {
  scanner.attach(3);
  pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT);
  Serial.begin(9600);
}

void loop() {
  scanner.write(90); delay(300);
  long ahead = pingCm();

  if (ahead < 22) {
    setMotors(0, 0); delay(150);
    setMotors(-110, -110); delay(300);

    scanner.write(20); delay(350);  // look left
    long leftCm = pingCm();
    scanner.write(160); delay(700); // look right
    long rightCm = pingCm();
    scanner.write(90); delay(250);

    Serial.print("L="); Serial.print(leftCm);
    Serial.print(" R="); Serial.println(rightCm);

    if (leftCm > rightCm) setMotors(-130, 130); // turn left
    else                  setMotors(130, -130); // turn right
    delay(450);
  } else {
    setMotors(140, 140);
  }
  delay(40);
}
// Note: define setMotors() from the core sketch above.`
        }
      ],
      sim: 'obstacle',
      tips: [
        { q: 'Distance reads 0 or 999 constantly', a: 'Check Echo is on a valid input pin, confirm GND is shared with the Arduino, and do not power the HC-SR04 from 3.3V. The 30 ms pulseIn timeout prevents the sketch from hanging.' },
        { q: 'The robot stops at nothing (false echoes)', a: 'Sound can bounce off table edges or angled walls. Mount the sensor level, at least 10 cm off the floor, and add a small averaging filter over 3 readings.' },
        { q: 'It turns the wrong way after reversing', a: 'Swap the IN3/IN4 wires on the right motor, or invert the signs inside setMotors(L, R).' },
        { q: 'Motors cause random resets', a: 'A low 4×AA pack under load can sag the Arduino rail. Power the Uno from its own 9V/USB source while keeping all GNDs tied, or add a 100 µF capacitor across the L298N input.' }
      ]
    },

    'bluetooth-robot': {
      slug: 'bluetooth-robot', num: '03', theme: 'purple',
      title: 'Bluetooth Controlled Robot',
      tagline: 'Remotely controlled via smartphone app.',
      summary: 'A wireless rover you drive from your phone. The HC-05 pairs like a classic Bluetooth headset and passes text commands straight into the Arduino Serial port, one letter moves a wheel.',
      difficulty: 'Beginner', duration: '2 to 3 hours', level: 'Level 03',
      language: 'Arduino C++',
      libraries: 'SoftwareSerial (built into the Arduino IDE)',
      stats: { inStock: 'Core parts in stock', est: 2074, pieces: 10 },
      heroStack: ['uno', 'hc05', 'l298n', 'chassis', 'app'],
      flow: [
        { icon: 'phone', title: 'Send', label: 'F, B, L, R, S', text: 'Arduino Bluetooth Controller sends a single character over Bluetooth Serial when you press a button or tilt the joystick.' },
        { icon: 'bluetooth', title: 'Receive', label: 'HC-05, 9600 baud', text: 'The HC-05 RX/TX pins act as a wireless UART. Pin D0/D1 are used by USB, so SoftwareSerial on D2/D3 keeps uploads working.' },
        { icon: 'driver', title: 'Drive', label: 'switch(cmd)', text: 'A switch statement maps each character to a motor pattern, forward, reverse, pivot left/right, or stop.' }
      ],
      parts: [
        { id: 'uno', qty: 1, required: true },
        { id: 'hc05', qty: 1, required: true },
        { id: 'l298n', qty: 1, required: true },
        { id: 'chassis', qty: 1, required: true },
        { id: 'battery', qty: 4, required: true },
        { id: 'jumpers', qty: 1, required: true },
        { id: 'app', qty: 1, required: true }
      ],
      steps: [
        {
          title: 'Pair HC-05 with your Android phone',
          time: '10 min', icon: 'bluetooth',
          body: 'Power the HC-05 (VCC → 5V, GND → GND) before opening Bluetooth settings. Search for "HC-05" and pair with PIN 1234 or 0000. No code needed yet, the blinking LED slows down once connected.',
          pairings: [
            { from: 'HC-05 VCC', to: 'Arduino 5V', color: 'red', note: 'module 5V tolerant' },
            { from: 'HC-05 GND', to: 'Arduino GND', color: 'navy', note: 'common ground' },
            { from: 'Android', to: 'HC-05 pairing', color: 'purple', note: 'PIN 1234 / 0000' }
          ]
        },
        {
          title: 'Protect the 3.3V RX pin',
          time: '15 min', icon: 'wires',
          body: 'HC-05 TX sends 3.3V which the Uno reads fine. Arduino TX sends 5V into HC-05 RX, so use a voltage divider: a 1kΩ series resistor from D3 to RXD, with a 2kΩ resistor from RXD to GND.',
          pairings: [
            { from: 'HC-05 TXD', to: 'Arduino D2 (RX)', color: 'lime', note: '3.3V → 5V OK' },
            { from: 'Arduino D3 (TX)', to: '1kΩ series resistor', color: 'purple', note: 'into the divider' },
            { from: 'Divider output', to: 'HC-05 RXD', color: 'yellow', note: '2kΩ to GND, 3.3V safe' }
          ]
        },
        {
          title: 'Hook up the L298N & battery',
          time: '25 min', icon: 'driver',
          body: 'Wire the two motors to OUT1–OUT4, the 4×AA holder to the L298N motor input and GND, the four direction pins to D4–D7, and PWM enables to D9/D10. Tie every GND together: Arduino, HC-05 and L298N.',
          pairings: [
            { from: 'Arduino D9 / D10', to: 'L298N ENA / ENB', color: 'lime', note: 'PWM speed' },
            { from: 'Arduino D4 / D5', to: 'L298N IN1 / IN2', color: 'purple', note: 'left direction' },
            { from: 'Arduino D6 / D7', to: 'L298N IN3 / IN4', color: 'purple', note: 'right direction' },
            { from: '4×AA holder −', to: 'All GNDs', color: 'navy', note: 'one common node' }
          ]
        },
        {
          title: 'Upload, open the app, drive',
          time: '20 min', icon: 'phone',
          body: 'Disconnect HC-05 RX/TX while uploading (or the USB upload can collide), upload the sketch, reconnect, then open Arduino Bluetooth Controller. Choose "Controller Mode", connect to HC-05, and use F/B/L/R/S or the joystick.',
          pairings: [
            { from: 'App button F', to: 'Serial "F"', color: 'purple', note: 'forward' },
            { from: 'App button S', to: 'Serial "S"', color: 'yellow', note: 'full stop' },
            { from: 'Serial Monitor', to: '9600 baud', color: 'lime', note: 'debug commands' }
          ]
        }
      ],
      codeTabs: [
        {
          name: 'Command parser', badge: 'Core sketch',
          desc: 'SoftwareSerial on D2/D3 keeps USB uploads working while the HC-05 streams single-character commands.',
          code: `// BLUETOOTH ROBOT, HC-05 + SoftwareSerial + L298N
#include <SoftwareSerial.h>
SoftwareSerial BT(2, 3);           // RX = D2, TX = D3

const int ENA = 9, ENB = 10;       // PWM speed
const int IN1 = 4, IN2 = 5;        // left motor
const int IN3 = 6, IN4 = 7;        // right motor
const int SPEED = 150;

void drive(int L, int R) {
  digitalWrite(IN1, L >= 0 ? HIGH : LOW);
  digitalWrite(IN2, L >= 0 ? LOW  : HIGH);
  digitalWrite(IN3, R >= 0 ? HIGH : LOW);
  digitalWrite(IN4, R >= 0 ? LOW  : HIGH);
  analogWrite(ENA, abs(L));
  analogWrite(ENB, abs(R));
}

void setup() {
  BT.begin(9600);                  // HC-05 default baud
  Serial.begin(9600);              // USB debug monitor
  pinMode(ENA, OUTPUT); pinMode(ENB, OUTPUT); pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT); pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
  drive(0, 0);
  Serial.println("HC-05 ready. Send F, B, L, R or S");
}

void loop() {
  if (BT.available()) {
    char cmd = BT.read();
    Serial.print("Command: "); Serial.println(cmd);

    switch (cmd) {
      case 'F': drive(SPEED, SPEED);  break; // forward
      case 'B': drive(-SPEED, -SPEED); break; // reverse
      case 'L': drive(-SPEED, SPEED); break; // pivot left
      case 'R': drive( SPEED, -SPEED); break; // pivot right
      case 'S': drive(0, 0);           break; // stop
      case '1': drive(SPEED * 0.55, SPEED * 0.55); break; // slow
      case '2': drive(255, 255);       break; // turbo
      default:  drive(0, 0);           break;
    }
  }
}`
        },
        {
          name: 'Watchdog safety', badge: 'Recommended',
          desc: 'Automatically stops the robot if the Bluetooth connection drops, no runaway rover.',
          code: `// BONUS: connection watchdog + speed control
#include <SoftwareSerial.h>
SoftwareSerial BT(2, 3);
unsigned long lastCommand = 0;
const unsigned long TIMEOUT = 1500; // ms without command = stop

void loop() {
  while (BT.available()) {
    char cmd = BT.read();
    lastCommand = millis();         // refresh heartbeat

    if (cmd == 'F') drive(150, 150);
    else if (cmd == 'B') drive(-150, -150);
    else if (cmd == 'L') drive(-140, 140);
    else if (cmd == 'R') drive(140, -140);
    else if (cmd == 'S') drive(0, 0);
  }

  // Joystick mode: parse "X:120,Y:240" style packets
  // or simply stop when nothing arrives for 1.5 s
  if (millis() - lastCommand > TIMEOUT && lastCommand > 0) {
    drive(0, 0);
  }
}
// Remember: call drive() from the core sketch above.`
        }
      ],
      sim: 'bluetooth',
      tips: [
        { q: 'Upload fails with "avrdude: stk500_getsync"', a: 'Unplug HC-05 TX/RX from D2/D3 while uploading, then reconnect after the upload finishes. USB and SoftwareSerial on the Uno can conflict during programming.' },
        { q: 'Phone cannot find HC-05', a: 'Older Android versions see classic Bluetooth HC-05. Some modern phones need you to turn off BLE scanning or use a serial terminal app. Try PIN 1234, then 0000.' },
        { q: 'Commands arrive garbled', a: 'Both sides must use 9600 baud: BT.begin(9600) and the app’s baud setting. If you changed HC-05 baud via AT commands, reset it with AT+UART=9600,0,0.' },
        { q: 'HC-05 gets warm or resets on connect', a: 'Use the 1kΩ / 2kΩ divider on RXD so the Uno never sends 5V into the 3.3V pin. Never power the module from an Arduino 3.3V pin during pairing peaks.' }
      ]
    }
  };

  function bestOffer(partId) {
    const part = PARTS[partId];
    if (!part) return null;
    const available = part.offers.filter(o => o.complete !== false && (o.stock === 'In stock' || o.stock === 'Free download'));
    const complete = part.offers.filter(o => o.complete !== false);
    const pool = available.length ? available : (complete.length ? complete : part.offers);
    return pool.slice().sort((a, b) => a.price - b.price)[0];
  }

  return { SHOPS, PARTS, PROJECTS, bestOffer };
})();
