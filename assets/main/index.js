System.register("chunks:///_virtual/ComboBadge.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, UIOpacity, Tween, Vec3, tween, Color, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      UIOpacity = module.UIOpacity;
      Tween = module.Tween;
      Vec3 = module.Vec3;
      tween = module.tween;
      Color = module.Color;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10;
      cclegacy._RF.push({}, "871d83ChKRNH5nVKk474uh8", "ComboBadge", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // Badge combo: x2 GOOD, x3 AWESOME, x4 ke atas FANTASTIC.
      // Setiap tingkat punya animasi berbeda (pulse, pulse + putar, squash-stretch + memantul).
      var ComboBadge = exports('ComboBadge', (_dec = ccclass('ComboBadge'), _dec2 = property({
        type: Label,
        tooltip: 'Label nama combo (GOOD!/AWESOME!/FANTASTIC!).'
      }), _dec3 = property({
        type: Label,
        tooltip: 'Label jumlah combo (COMBO x2).'
      }), _dec4 = property({
        type: Node,
        tooltip: 'Node yang dianimasikan (biasanya node badge ini sendiri).'
      }), _dec5 = property({
        tooltip: 'Teks combo x2.'
      }), _dec6 = property({
        tooltip: 'Teks combo x3.'
      }), _dec7 = property({
        tooltip: 'Teks combo x4 ke atas.'
      }), _dec8 = property({
        min: 0.2,
        tooltip: 'Lama badge tampil (detik).'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ComboBadge, _Component);
        function ComboBadge() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "titleLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "countLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "body", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goodText", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "awesomeText", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fantasticText", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goodColor", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "awesomeColor", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fantasticColor", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "visibleSeconds", _descriptor10, _assertThisInitialized(_this));
          _this.opacity = null;
          _this.home = new Vec3();
          return _this;
        }
        var _proto = ComboBadge.prototype;
        _proto.onLoad = function onLoad() {
          var _this$getComponent;
          this.opacity = (_this$getComponent = this.getComponent(UIOpacity)) != null ? _this$getComponent : this.addComponent(UIOpacity);
          this.opacity.opacity = 0;
          this.home = this.body.position.clone();
        };
        _proto.show = function show(combo) {
          if (combo < 2) return;
          var tier = combo >= 4 ? 2 : combo - 2;
          this.titleLabel.string = [this.goodText, this.awesomeText, this.fantasticText][tier];
          this.titleLabel.color = [this.goodColor, this.awesomeColor, this.fantasticColor][tier];
          this.countLabel.string = 'COMBO x' + combo;
          var opacity = this.opacity;
          Tween.stopAllByTarget(opacity);
          Tween.stopAllByTarget(this.body);
          this.body.setScale(Vec3.ONE);
          this.body.angle = 0;
          var home = this.home.clone();
          this.body.setPosition(home);
          opacity.opacity = 255;
          if (tier === 0) {
            // GOOD: pulse 1 -> 1,3 -> 1 (0,67 detik)
            this.body.setScale(new Vec3(0.4, 0.4, 1));
            tween(this.body).to(0.2, {
              scale: new Vec3(1.3, 1.3, 1)
            }, {
              easing: 'backOut'
            }).to(0.47, {
              scale: Vec3.ONE
            }, {
              easing: 'sineInOut'
            }).start();
          } else if (tier === 1) {
            // AWESOME: pulse lebih besar sambil berputar sedikit
            this.body.setScale(Vec3.ZERO);
            tween(this.body).to(0.18, {
              scale: new Vec3(1.45, 1.45, 1),
              angle: -8
            }, {
              easing: 'backOut'
            }).to(0.12, {
              angle: 8
            }).to(0.3, {
              scale: Vec3.ONE,
              angle: 0
            }, {
              easing: 'sineOut'
            }).start();
          } else {
            // FANTASTIC: squash-stretch (x 1,2 / y 0,8) dan memantul +-21 px (0,87 detik)
            this.body.setScale(Vec3.ZERO);
            tween(this.body).to(0.15, {
              scale: new Vec3(1.2, 0.8, 1)
            }, {
              easing: 'quadOut'
            }).to(0.12, {
              scale: new Vec3(0.85, 1.2, 1),
              position: home.clone().add3f(0, 21, 0)
            }).to(0.12, {
              scale: new Vec3(1.1, 0.9, 1),
              position: home.clone().add3f(0, -21, 0)
            }).to(0.12, {
              scale: new Vec3(0.95, 1.05, 1),
              position: home.clone().add3f(0, 10, 0)
            }).to(0.36, {
              scale: Vec3.ONE,
              position: home
            }, {
              easing: 'backOut'
            }).start();
          }
          tween(opacity).delay(this.visibleSeconds).to(0.25, {
            opacity: 0
          }).start();
        };
        _proto.hide = function hide() {
          if (!this.opacity) return;
          Tween.stopAllByTarget(this.opacity);
          this.opacity.opacity = 0;
        };
        return ComboBadge;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "titleLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "countLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "body", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "goodText", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'GOOD!';
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "awesomeText", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'AWESOME!';
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "fantasticText", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'FANTASTIC!';
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "goodColor", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(92, 255, 213, 255);
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "awesomeColor", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 236, 123, 255);
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "fantasticColor", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 105, 180, 255);
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "visibleSeconds", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.1;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FloatingText.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, instantiate, UIOpacity, Vec3, tween, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      instantiate = module.instantiate;
      UIOpacity = module.UIOpacity;
      Vec3 = module.Vec3;
      tween = module.tween;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "72b4bKLnfZOaZ4A8e5RABrd", "FloatingText", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FloatingText = exports('FloatingText', (_dec = ccclass('FloatingText'), _dec2 = property({
        type: Label,
        tooltip: 'Label yang menampilkan teks.'
      }), _dec3 = property({
        tooltip: 'Jarak naik (px).'
      }), _dec4 = property({
        min: 0.1,
        tooltip: 'Lama animasi (detik).'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FloatingText, _Component);
        function FloatingText() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "label", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rise", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "duration", _descriptor3, _assertThisInitialized(_this));
          _this.pool = [];
          return _this;
        }
        var _proto = FloatingText.prototype;
        _proto.spawn = function spawn(text, worldPos, color, delay) {
          var _this$pool$pop,
            _node$getComponent,
            _this2 = this;
          if (delay === void 0) {
            delay = 0;
          }
          var node = (_this$pool$pop = this.pool.pop()) != null ? _this$pool$pop : instantiate(this.node);
          node.parent = this.node.parent;
          node.setSiblingIndex(node.parent.children.length - 1);
          node.active = true;
          node.setWorldPosition(worldPos);
          var copy = node.getComponent(FloatingText);
          copy.label.string = text;
          if (color) copy.label.color = color;
          var opacity = (_node$getComponent = node.getComponent(UIOpacity)) != null ? _node$getComponent : node.addComponent(UIOpacity);
          opacity.opacity = 0;
          node.setScale(new Vec3(0.5, 0.5, 1));
          var end = node.position.clone().add3f(0, this.rise, 0);
          tween(opacity).delay(delay).to(0.1, {
            opacity: 255
          }).delay(this.duration * 0.55).to(this.duration * 0.35, {
            opacity: 0
          }).start();
          tween(node).delay(delay).to(0.15, {
            scale: new Vec3(1.2, 1.2, 1)
          }, {
            easing: 'backOut'
          }).to(0.1, {
            scale: Vec3.ONE
          }).start();
          tween(node).delay(delay).to(this.duration, {
            position: end
          }, {
            easing: 'quadOut'
          }).call(function () {
            node.active = false;
            _this2.pool.push(node);
          }).start();
        };
        return FloatingText;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "rise", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 56;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "duration", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameConfig.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _initializerDefineProperty, cclegacy, _decorator, Color;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _initializerDefineProperty = module.initializerDefineProperty;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Color = module.Color;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "080f74DrFBJSarK55+C0wmf", "GameConfig", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var DifficultyConfig = exports('DifficultyConfig', (_dec = ccclass('DifficultyConfig'), _dec2 = property({
        tooltip: 'Nama yang tampil di HUD dan halaman hasil.'
      }), _dec3 = property({
        min: 2,
        step: 1,
        tooltip: 'Jumlah kolom tile.'
      }), _dec4 = property({
        min: 2,
        step: 1,
        tooltip: 'Jumlah baris tile. Kolom x baris harus genap.'
      }), _dec5 = property({
        min: 1,
        step: 1,
        tooltip: 'Jumlah jenis karakter per ronde. Satu jenis boleh muncul lebih dari satu pasang.'
      }), _dec6 = property({
        tooltip: 'Warna label difficulty dan isi bar timer.'
      }), _dec(_class = (_class2 = function DifficultyConfig() {
        _initializerDefineProperty(this, "label", _descriptor, this);
        _initializerDefineProperty(this, "columns", _descriptor2, this);
        _initializerDefineProperty(this, "rows", _descriptor3, this);
        _initializerDefineProperty(this, "kindCount", _descriptor4, this);
        _initializerDefineProperty(this, "color", _descriptor5, this);
      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'EASY';
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "columns", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "rows", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "kindCount", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "color", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(92, 255, 213, 255);
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameplayPage.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ComboBadge.ts', './FloatingText.ts', './LinkLine.ts', './MatchEffects.ts', './OnetBoard.ts', './OnetTile.ts', './PowerUpButton.ts', './UiTweens.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _createForOfIteratorHelperLoose, _createClass, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, ProgressBar, Sprite, Label, tween, UITransform, instantiate, Color, Vec3, Tween, Button, Component, ComboBadge, FloatingText, LinkLine, MatchEffects, EMPTY, OnetBoard, OnetTile, PowerUpButton, punch, popupShow, popupHide, popIn;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      ProgressBar = module.ProgressBar;
      Sprite = module.Sprite;
      Label = module.Label;
      tween = module.tween;
      UITransform = module.UITransform;
      instantiate = module.instantiate;
      Color = module.Color;
      Vec3 = module.Vec3;
      Tween = module.Tween;
      Button = module.Button;
      Component = module.Component;
    }, function (module) {
      ComboBadge = module.ComboBadge;
    }, function (module) {
      FloatingText = module.FloatingText;
    }, function (module) {
      LinkLine = module.LinkLine;
    }, function (module) {
      MatchEffects = module.MatchEffects;
    }, function (module) {
      EMPTY = module.EMPTY;
      OnetBoard = module.OnetBoard;
    }, function (module) {
      OnetTile = module.OnetTile;
    }, function (module) {
      PowerUpButton = module.PowerUpButton;
    }, function (module) {
      punch = module.punch;
      popupShow = module.popupShow;
      popupHide = module.popupHide;
      popIn = module.popIn;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _dec25, _dec26, _dec27, _dec28, _dec29, _dec30, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19, _descriptor20, _descriptor21, _descriptor22, _descriptor23, _descriptor24, _descriptor25, _descriptor26, _descriptor27, _descriptor28, _descriptor29, _class3;
      cclegacy._RF.push({}, "a7368jLSE1DlYpHdwgIinTS", "GameplayPage", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GameplayPage = exports('GameplayPage', (_dec = ccclass('GameplayPage'), _dec2 = property({
        type: Node,
        tooltip: 'Area papan. Ukuran UITransform-nya menentukan ukuran tile otomatis.'
      }), _dec3 = property({
        type: LinkLine,
        tooltip: 'Komponen garis penghubung saat match.'
      }), _dec4 = property({
        type: MatchEffects,
        tooltip: 'Lapisan efek (percikan, titik terbang, kilatan).'
      }), _dec5 = property({
        type: FloatingText,
        tooltip: 'Template teks melayang (+10, +2s). Biarkan nonaktif.'
      }), _dec6 = property({
        type: ComboBadge,
        tooltip: 'Badge GOOD / AWESOME / FANTASTIC.'
      }), _dec7 = property({
        type: PowerUpButton,
        tooltip: 'Tombol Hint.'
      }), _dec8 = property({
        type: PowerUpButton,
        tooltip: 'Tombol Shuffle.'
      }), _dec9 = property({
        type: ProgressBar,
        tooltip: 'Bar sisa waktu.'
      }), _dec10 = property({
        type: Sprite,
        tooltip: 'Sprite isi bar timer (warnanya mengikuti difficulty).'
      }), _dec11 = property({
        type: Node,
        tooltip: 'Kartu waktu yang berdenyut saat +2s dan saat waktu hampir habis.'
      }), _dec12 = property(Label), _dec13 = property(Label), _dec14 = property(Label), _dec15 = property({
        type: Label,
        tooltip: 'Label nama difficulty (EASY/MEDIUM/HARD) di HUD.'
      }), _dec16 = property({
        type: Label,
        tooltip: 'Teks petunjuk singkat di bawah papan.'
      }), _dec17 = property({
        type: Node,
        tooltip: 'Overlay dialog jeda.'
      }), _dec18 = property({
        type: Node,
        tooltip: 'Panel dialog jeda (dianimasikan pop).'
      }), _dec19 = property({
        type: Node,
        tooltip: 'Overlay dialog akhir ronde (menang / waktu habis).'
      }), _dec20 = property({
        type: Node,
        tooltip: 'Panel dialog akhir ronde.'
      }), _dec21 = property({
        type: Label,
        tooltip: 'Judul dialog akhir ronde.'
      }), _dec22 = property({
        type: Label,
        tooltip: 'Angka skor akhir (menghitung naik).'
      }), _dec23 = property({
        type: Label,
        tooltip: 'Rincian skor, bonus waktu, dan best score.'
      }), _dec24 = property({
        tooltip: 'Judul saat papan bersih.'
      }), _dec25 = property({
        tooltip: 'Judul saat waktu habis.'
      }), _dec26 = property({
        tooltip: 'Format teks sisa pasangan. {pairs} diganti angka.'
      }), _dec27 = property({
        tooltip: 'Warna teks waktu saat hampir habis.'
      }), _dec28 = property({
        tooltip: 'Warna teks +2s.'
      }), _dec29 = property({
        tooltip: 'Warna teks +10 / +20.'
      }), _dec30 = property({
        min: 0,
        tooltip: 'Total waktu acak munculnya tile di awal ronde (detik).'
      }), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GameplayPage, _Component);
        function GameplayPage() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "tileLayer", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "linkLine", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "effects", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "floatingText", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "comboBadge", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hintButton", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "shuffleButton", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timer", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timerFill", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeCard", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeLabel", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "scoreLabel", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pairsLabel", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "difficultyLabel", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "statusLabel", _descriptor15, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pauseOverlay", _descriptor16, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pausePanel", _descriptor17, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "roundEndOverlay", _descriptor18, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "roundEndPanel", _descriptor19, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "roundEndTitle", _descriptor20, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "roundEndScore", _descriptor21, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "roundEndDetail", _descriptor22, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "winTitle", _descriptor23, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "loseTitle", _descriptor24, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pairsTextFormat", _descriptor25, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "warningColor", _descriptor26, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeBonusColor", _descriptor27, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "scoreBonusColor", _descriptor28, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "spawnSpread", _descriptor29, _assertThisInitialized(_this));
          _this.setup = null;
          _this.board = new OnetBoard();
          _this.tiles = [];
          _this.homes = [];
          _this.cellSize = 0;
          _this.phase = 'idle';
          _this.locked = false;
          _this.selected = -1;
          _this.hintPair = null;
          _this.seconds = 0;
          _this.score = 0;
          _this.shownScore = 0;
          _this.combo = 0;
          _this.comboTimer = 0;
          _this.hints = 0;
          _this.shuffles = 0;
          _this.idleTimer = 0;
          _this.lastWarnSecond = -1;
          _this.totalPairs = 0;
          _this.normalTimeColor = new Color();
          return _this;
        }
        var _proto = GameplayPage.prototype;
        _proto.onLoad = function onLoad() {
          this.normalTimeColor = this.timeLabel.color.clone();
        };
        _proto.startRound = function startRound(setup) {
          var _this2 = this;
          this.setup = setup;
          this.unscheduleAllCallbacks();
          this.pauseOverlay.active = false;
          this.roundEndOverlay.active = false;
          this.linkLine.clear();
          this.effects.clearAll();
          this.comboBadge.hide();
          this.effects.setup(setup.sparkFrame, setup.pointFrame, setup.matchParticlePrefab);
          var frames = setup.tileFrames.filter(function (frame) {
            return !!frame;
          });
          if (!frames.length || !setup.tilePrefab) {
            this.phase = 'idle';
            this.statusLabel.string = 'Fill Tile Frames and Tile Prefab in the GameRoot Inspector (Canvas).';
            return;
          }
          var difficulty = setup.difficulty,
            rules = setup.rules;
          this.board.reset(difficulty.rows, difficulty.columns, difficulty.kindCount, frames.length);
          this.buildTiles(setup);
          this.seconds = rules.startSeconds;
          this.score = 0;
          this.shownScore = 0;
          this.combo = 0;
          this.comboTimer = 0;
          this.hints = Math.max(0, Math.floor(rules.hintsPerRound));
          this.shuffles = Math.max(0, Math.floor(rules.shufflesPerRound));
          this.idleTimer = 0;
          this.lastWarnSecond = -1;
          this.selected = -1;
          this.hintPair = null;
          this.locked = false;
          this.totalPairs = this.board.remainingPairs;
          this.difficultyLabel.string = difficulty.label;
          this.difficultyLabel.color = difficulty.color;
          this.timerFill.color = difficulty.color;
          this.timeLabel.color = this.normalTimeColor;
          this.scoreLabel.string = '0';
          this.statusLabel.string = 'Connect two matching tiles with up to 2 turns.';
          this.phase = 'spawning';
          var lastDelay = 0;
          for (var _iterator = _createForOfIteratorHelperLoose(this.tiles), _step; !(_step = _iterator()).done;) {
            var tile = _step.value;
            var delay = Math.random() * this.spawnSpread;
            lastDelay = Math.max(lastDelay, delay);
            tile.playShow(delay);
          }
          this.scheduleOnce(function () {
            if (_this2.phase === 'spawning') _this2.phase = 'playing';
          }, lastDelay + 0.3);
          this.updateHud();
        };
        _proto.onDisable = function onDisable() {
          var _this$linkLine, _this$effects;
          this.unscheduleAllCallbacks();
          this.phase = 'idle';
          this.pauseOverlay.active = false;
          if (this.roundEndOverlay) this.roundEndOverlay.active = false;
          (_this$linkLine = this.linkLine) == null || _this$linkLine.clear();
          (_this$effects = this.effects) == null || _this$effects.clearAll();
        };
        _proto.update = function update(dt) {
          if (this.phase !== 'playing' || !this.setup) return;
          var rules = this.setup.rules;
          this.seconds = Math.max(0, this.seconds - dt);
          if (this.comboTimer > 0) {
            this.comboTimer -= dt;
            if (this.comboTimer <= 0) this.combo = 0;
          }
          this.idleTimer += dt;
          if (this.idleTimer >= rules.idleHintSeconds && this.hints > 0) this.hintButton.setPulse(true);
          var whole = Math.ceil(this.seconds);
          if (this.seconds > 0 && this.seconds <= rules.warningSeconds && whole !== this.lastWarnSecond) {
            this.lastWarnSecond = whole;
            this.timeLabel.color = this.warningColor;
            punch(this.timeCard, 1.08);
            this.setup.playSfx('timeWarning');
          } else if (this.seconds > rules.warningSeconds && this.lastWarnSecond !== -1) {
            this.lastWarnSecond = -1;
            this.timeLabel.color = this.normalTimeColor;
          }
          this.updateTime();
          if (this.seconds <= 0) this.finish(false);
        };
        _proto.showHint = function showHint() {
          if (!this.canPlay || !this.setup) return;
          if (this.hints <= 0) {
            this.statusLabel.string = 'No hints left.';
            this.setup.playSfx('error');
            return;
          }
          var match = this.board.findMatch();
          if (!match) {
            this.runShuffle('No pairs left. Shuffling the board.');
            return;
          }
          this.hints--;
          this.idleTimer = 0;
          this.hintButton.punch();
          this.clearSelection();
          this.clearHint();
          this.hintPair = [match.first, match.second];
          this.tiles[match.first].setHint(true);
          this.tiles[match.second].setHint(true);
          this.statusLabel.string = 'The wiggling pair can be connected.';
          this.setup.playSfx('hint');
          this.updateHud();
        };
        _proto.shuffle = function shuffle() {
          if (!this.canPlay || this.shuffles <= 0) return;
          this.shuffles--;
          this.shuffleButton.punch();
          this.runShuffle('Tiles shuffled.');
        };
        _proto.pause = function pause() {
          var _this$setup;
          if (this.phase !== 'playing' && this.phase !== 'spawning') return;
          this.phase = 'paused';
          (_this$setup = this.setup) == null || _this$setup.playSfx('click');
          popupShow(this.pauseOverlay, this.pausePanel);
        };
        _proto.resume = function resume() {
          var _this$setup2,
            _this3 = this;
          if (this.phase !== 'paused') return;
          (_this$setup2 = this.setup) == null || _this$setup2.playSfx('click');
          popupHide(this.pauseOverlay, this.pausePanel, function () {
            _this3.phase = 'playing';
          });
        }

        // Dialog akhir ronde: judul pop, skor menghitung naik ke skor akhir (skor + bonus waktu).
        ;

        _proto.showRoundEnd = function showRoundEnd(result) {
          var _this4 = this;
          this.roundEndTitle.string = result.won ? this.winTitle : this.loseTitle;
          this.roundEndDetail.string = (result.won ? 'Score ' + result.score + ' + time bonus ' + result.timeBonus : result.matchedPairs + ' of ' + result.totalPairs + ' pairs') + (result.isNewBest ? '  ·  NEW BEST!' : '  ·  Best ' + result.bestScore);
          this.roundEndScore.string = '0';
          popupShow(this.roundEndOverlay, this.roundEndPanel);
          popIn(this.roundEndTitle.node, 0.3, 1.25);
          var counter = {
            value: 0
          };
          tween(counter).delay(0.45).to(1.0, {
            value: result.finalScore
          }, {
            easing: 'quadOut',
            onUpdate: function onUpdate() {
              _this4.roundEndScore.string = String(Math.round(counter.value));
            }
          }).call(function () {
            _this4.roundEndScore.string = String(result.finalScore);
            popIn(_this4.roundEndScore.node, 0, 1.3, 1);
          }).start();
        };
        _proto.buildTiles = function buildTiles(setup) {
          var _sample$getComponent,
            _this5 = this;
          var _setup$difficulty = setup.difficulty,
            rows = _setup$difficulty.rows,
            columns = _setup$difficulty.columns;
          for (var _i = 0, _arr = [].concat(this.tileLayer.children); _i < _arr.length; _i++) {
            var child = _arr[_i];
            child.destroy();
          }
          this.tiles = [];
          this.homes = [];
          var area = this.tileLayer.getComponent(UITransform);
          this.cellSize = Math.min(area.width / columns, area.height / rows);
          var sample = instantiate(setup.tilePrefab);
          var prefabSize = ((_sample$getComponent = sample.getComponent(UITransform)) == null ? void 0 : _sample$getComponent.width) || this.cellSize;
          sample.destroy();
          var scale = this.cellSize * 0.94 / prefabSize;
          var _loop = function _loop(index) {
            var node = instantiate(setup.tilePrefab);
            node.name = 'Tile ' + (Math.floor(index / columns) + 1) + '.' + (index % columns + 1);
            node.parent = _this5.tileLayer;
            var home = _this5.cellPosition({
              row: Math.floor(index / columns),
              col: index % columns
            });
            node.setPosition(home);
            node.setScale(new Vec3(scale, scale, 1));
            var tile = node.getComponent(OnetTile);
            tile.button.node.on(Button.EventType.CLICK, function () {
              return _this5.select(index);
            }, _this5);
            _this5.tiles.push(tile);
            _this5.homes.push(home);
          };
          for (var index = 0; index < rows * columns; index++) {
            _loop(index);
          }
          this.renderAll();
        };
        _proto.renderAll = function renderAll() {
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.tiles.entries()), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              index = _step2$value[0],
              tile = _step2$value[1];
            this.renderTile(index, tile);
          }
        };
        _proto.renderTile = function renderTile(index, tile) {
          var _frames$kind;
          var kind = this.board.kindAt(index);
          var setup = this.setup;
          var frames = setup.tileFrames;
          tile.setKind(kind === EMPTY ? null : (_frames$kind = frames[kind]) != null ? _frames$kind : null, kind === EMPTY ? null : this.kindColor(kind));
        };
        _proto.kindColor = function kindColor(kind) {
          var colors = this.setup.tileColors;
          return colors.length ? colors[kind % colors.length] : Color.WHITE;
        };
        _proto.cellPosition = function cellPosition(_ref) {
          var row = _ref.row,
            col = _ref.col;
          var rows = this.board.rows;
          var columns = this.board.columns;
          var ring = this.cellSize * 0.75;
          var x = col < 0 ? -(columns / 2) * this.cellSize - ring + this.cellSize / 2 : col >= columns ? columns / 2 * this.cellSize + ring - this.cellSize / 2 : (col - (columns - 1) / 2) * this.cellSize;
          var y = row < 0 ? rows / 2 * this.cellSize + ring - this.cellSize / 2 : row >= rows ? -(rows / 2) * this.cellSize - ring + this.cellSize / 2 : ((rows - 1) / 2 - row) * this.cellSize;
          return new Vec3(x, y, 0);
        };
        _proto.toWorld = function toWorld(local) {
          return this.tileLayer.getComponent(UITransform).convertToWorldSpaceAR(local);
        };
        _proto.select = function select(index) {
          if (!this.canPlay || !this.setup || this.board.kindAt(index) === EMPTY) return;
          var previous = this.selected;
          if (previous === index) {
            this.clearSelection();
            return;
          }
          if (previous < 0 || this.board.kindAt(previous) !== this.board.kindAt(index)) {
            this.clearSelection();
            this.selected = index;
            this.tiles[index].setSelected(true);
            this.setup.playSfx('select');
            return;
          }
          var match = this.board.match(previous, index);
          if (match) {
            this.selected = -1;
            this.applyMatch(match);
          } else {
            this.clearSelection();
            this.tiles[previous].playWrong();
            this.tiles[index].playWrong();
            this.statusLabel.string = 'Path is blocked or needs more than 2 turns.';
            this.setup.playSfx('error');
          }
        };
        _proto.applyMatch = function applyMatch(match) {
          var _this6 = this;
          var setup = this.setup;
          var rules = setup.rules;
          var color = this.kindColor(this.board.kindAt(match.first));
          this.board.remove(match);
          if (this.hintPair && (this.hintPair.indexOf(match.first) >= 0 || this.hintPair.indexOf(match.second) >= 0)) this.clearHint();
          this.combo = this.comboTimer > 0 ? this.combo + 1 : 1;
          this.comboTimer = rules.comboWindow;
          var gained = this.combo >= 2 ? rules.comboScore : rules.matchScore;
          this.score += gained;
          this.seconds += rules.timeBonusPerMatch;
          this.idleTimer = 0;
          this.hintButton.setPulse(false);
          var linkTransform = this.linkLine.getComponent(UITransform);
          var pathWorld = match.path.map(function (cell) {
            return _this6.toWorld(_this6.cellPosition(cell));
          });
          this.linkLine.show(pathWorld.map(function (p) {
            return linkTransform.convertToNodeSpaceAR(p);
          }));
          var _loop2 = function _loop2() {
            var index = _arr2[_i2];
            var world = _this6.toWorld(_this6.homes[index]);
            _this6.tiles[index].playHide(function () {
              return _this6.effects.burst(world, color);
            });
          };
          for (var _i2 = 0, _arr2 = [match.first, match.second]; _i2 < _arr2.length; _i2++) {
            _loop2();
          }
          setup.playSfx('match');
          var middle = pathWorld[Math.floor(pathWorld.length / 2)];
          var scoreWorld = this.scoreLabel.node.worldPosition.clone();
          this.effects.flyPoint(middle, scoreWorld, function () {
            _this6.shownScore += gained;
            _this6.scoreLabel.string = String(_this6.shownScore);
            punch(_this6.scoreLabel.node);
            _this6.floatingText.spawn('+' + rules.matchScore, scoreWorld.clone().add3f(0, 24, 0), _this6.scoreBonusColor);
            if (gained > rules.matchScore) {
              _this6.floatingText.spawn('+' + (gained - rules.matchScore), scoreWorld.clone().add3f(34, 24, 0), _this6.scoreBonusColor, 0.18);
            }
            setup.playSfx('point');
          });
          if (rules.timeBonusPerMatch > 0) {
            this.floatingText.spawn('+' + rules.timeBonusPerMatch + 's', this.timeLabel.node.worldPosition.clone().add3f(0, 26, 0), this.timeBonusColor);
            punch(this.timeCard, 1.06);
          }
          if (this.combo >= 2) {
            this.comboBadge.show(this.combo);
            setup.playSfx('combo');
          }
          this.statusLabel.string = this.combo >= 2 ? 'Combo x' + this.combo + '! +' + gained + ' points' : 'Match! +' + gained + ' points';
          this.updateHud();
          if (!this.board.remainingPairs) {
            this.phase = 'finishing';
            this.scheduleOnce(function () {
              return _this6.finish(true);
            }, 1.0);
          } else if (!this.board.findMatch()) {
            this.locked = true;
            this.scheduleOnce(function () {
              _this6.locked = false;
              _this6.runShuffle('No moves left. Shuffling the board.');
            }, 0.45);
          }
        };
        _proto.runShuffle = function runShuffle(message) {
          var _this7 = this;
          if (!this.setup) return;
          this.locked = true;
          this.clearSelection();
          this.clearHint();
          this.setup.playSfx('shuffle');
          this.statusLabel.string = message;
          var center = Vec3.ZERO;
          for (var _iterator3 = _createForOfIteratorHelperLoose(this.tiles), _step3; !(_step3 = _iterator3()).done;) {
            var tile = _step3.value;
            if (tile.isEmpty) continue;
            Tween.stopAllByTarget(tile.node);
            tween(tile.node).to(0.25, {
              position: center
            }, {
              easing: 'quadIn'
            }).start();
          }
          this.scheduleOnce(function () {
            _this7.effects.ring(_this7.toWorld(center), _this7.cellSize * 3);
            _this7.board.shuffle();
            _this7.renderAll();
            for (var _iterator4 = _createForOfIteratorHelperLoose(_this7.tiles.entries()), _step4; !(_step4 = _iterator4()).done;) {
              var _step4$value = _step4.value,
                index = _step4$value[0],
                tile = _step4$value[1];
              Tween.stopAllByTarget(tile.node);
              if (tile.isEmpty) {
                tile.node.setPosition(_this7.homes[index]);
                continue;
              }
              tile.node.setPosition(center);
              tween(tile.node).delay(Math.random() * 0.1).to(0.35, {
                position: _this7.homes[index]
              }, {
                easing: 'backOut'
              }).start();
            }
          }, 0.27);
          this.scheduleOnce(function () {
            _this7.locked = false;
            _this7.updateHud();
            if (_this7.board.remainingPairs && !_this7.board.findMatch()) _this7.runShuffle(message);
          }, 0.8);
        };
        _proto.clearSelection = function clearSelection() {
          var _this$tiles$this$sele;
          if (this.selected >= 0) (_this$tiles$this$sele = this.tiles[this.selected]) == null || _this$tiles$this$sele.setSelected(false);
          this.selected = -1;
        };
        _proto.clearHint = function clearHint() {
          if (!this.hintPair) return;
          for (var _iterator5 = _createForOfIteratorHelperLoose(this.hintPair), _step5; !(_step5 = _iterator5()).done;) {
            var _this$tiles$index;
            var index = _step5.value;
            (_this$tiles$index = this.tiles[index]) == null || _this$tiles$index.setHint(false);
          }
          this.hintPair = null;
        };
        _proto.updateHud = function updateHud() {
          this.pairsLabel.string = this.pairsTextFormat.replace('{pairs}', String(this.board.remainingPairs).padStart(2, '0'));
          this.hintButton.setCount(this.hints, this.hints > 0);
          this.shuffleButton.setCount(this.shuffles, this.shuffles > 0);
          this.updateTime();
        };
        _proto.updateTime = function updateTime() {
          var _this$setup3;
          var whole = Math.ceil(this.seconds);
          var text = String(Math.floor(whole / 60)).padStart(2, '0') + ':' + String(whole % 60).padStart(2, '0');
          if (this.timeLabel.string !== text) this.timeLabel.string = text;
          var start = ((_this$setup3 = this.setup) == null ? void 0 : _this$setup3.rules.startSeconds) || 1;
          this.timer.progress = Math.min(1, this.seconds / start);
        };
        _proto.finish = function finish(won) {
          if (this.phase === 'finished' || !this.setup) return;
          this.unscheduleAllCallbacks();
          this.phase = 'finished';
          this.locked = false;
          this.clearSelection();
          this.clearHint();
          this.hintButton.setPulse(false);
          var timeBonus = won ? Math.floor(this.seconds) * this.setup.rules.finalBonusPerSecond : 0;
          this.setup.playSfx(won ? 'win' : 'lose');
          var stats = {
            won: won,
            score: this.score,
            timeBonus: timeBonus,
            matchedPairs: this.totalPairs - this.board.remainingPairs,
            totalPairs: this.totalPairs
          };
          this.node.emit(GameplayPage.ROUND_FINISHED, stats);
        };
        _createClass(GameplayPage, [{
          key: "canPlay",
          get: function get() {
            return !this.locked && (this.phase === 'playing' || this.phase === 'spawning');
          }
        }]);
        return GameplayPage;
      }(Component), _class3.ROUND_FINISHED = 'round-finished', _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "tileLayer", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "linkLine", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "effects", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "floatingText", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "comboBadge", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "hintButton", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "shuffleButton", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "timer", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "timerFill", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "timeCard", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "timeLabel", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "scoreLabel", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "pairsLabel", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "difficultyLabel", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "statusLabel", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "pauseOverlay", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "pausePanel", [_dec18], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "roundEndOverlay", [_dec19], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "roundEndPanel", [_dec20], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor20 = _applyDecoratedDescriptor(_class2.prototype, "roundEndTitle", [_dec21], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor21 = _applyDecoratedDescriptor(_class2.prototype, "roundEndScore", [_dec22], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor22 = _applyDecoratedDescriptor(_class2.prototype, "roundEndDetail", [_dec23], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor23 = _applyDecoratedDescriptor(_class2.prototype, "winTitle", [_dec24], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 'Board Cleared!';
        }
      }), _descriptor24 = _applyDecoratedDescriptor(_class2.prototype, "loseTitle", [_dec25], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "Time's Up!";
        }
      }), _descriptor25 = _applyDecoratedDescriptor(_class2.prototype, "pairsTextFormat", [_dec26], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return '{pairs} PAIRS LEFT';
        }
      }), _descriptor26 = _applyDecoratedDescriptor(_class2.prototype, "warningColor", [_dec27], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 80, 96, 255);
        }
      }), _descriptor27 = _applyDecoratedDescriptor(_class2.prototype, "timeBonusColor", [_dec28], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(120, 220, 255, 255);
        }
      }), _descriptor28 = _applyDecoratedDescriptor(_class2.prototype, "scoreBonusColor", [_dec29], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 236, 123, 255);
        }
      }), _descriptor29 = _applyDecoratedDescriptor(_class2.prototype, "spawnSpread", [_dec30], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameRoot.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GameConfig.ts', './GameplayPage.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _extends, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, SpriteFrame, Color, Prefab, AudioSource, AudioClip, sys, Component, DifficultyConfig, GameplayPage;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _extends = module.extends;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      SpriteFrame = module.SpriteFrame;
      Color = module.Color;
      Prefab = module.Prefab;
      AudioSource = module.AudioSource;
      AudioClip = module.AudioClip;
      sys = module.sys;
      Component = module.Component;
    }, function (module) {
      DifficultyConfig = module.DifficultyConfig;
    }, function (module) {
      GameplayPage = module.GameplayPage;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _dec25, _dec26, _dec27, _dec28, _dec29, _dec30, _dec31, _dec32, _dec33, _dec34, _dec35, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19, _descriptor20, _descriptor21, _descriptor22, _descriptor23, _descriptor24, _descriptor25, _descriptor26, _descriptor27, _descriptor28, _descriptor29, _descriptor30, _descriptor31, _descriptor32, _descriptor33, _descriptor34;
      cclegacy._RF.push({}, "f578fb42nFOApiVPxcr+PQI", "GameRoot", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GameRoot = exports('GameRoot', (_dec = ccclass('GameRoot'), _dec2 = property({
        type: GameplayPage,
        tooltip: 'Komponen GameplayPage (Canvas > GameplayPage).'
      }), _dec3 = property({
        type: [SpriteFrame],
        tooltip: 'Gambar karakter tile. Seret sub-aset SpriteFrame ke sini. Minimal sebanyak kindCount difficulty tertinggi.'
      }), _dec4 = property({
        type: [Color],
        tooltip: 'Warna latar tile per jenis (jenis ke-n memakai warna ke n mod jumlah warna).'
      }), _dec5 = property({
        type: Prefab,
        tooltip: 'Prefab OnetTile yang digandakan untuk setiap sel papan.'
      }), _dec6 = property({
        type: SpriteFrame,
        tooltip: 'Gambar percikan saat tile hilang dan kilatan.'
      }), _dec7 = property({
        type: SpriteFrame,
        tooltip: 'Gambar titik yang terbang ke skor (kosong = pakai Spark Frame).'
      }), _dec8 = property({
        type: Prefab,
        tooltip: 'Opsional: prefab ParticleSystem2D yang diputar saat tile hilang.'
      }), _dec9 = property({
        type: AudioSource,
        tooltip: 'AudioSource untuk musik latar.'
      }), _dec10 = property({
        type: AudioSource,
        tooltip: 'AudioSource untuk efek suara.'
      }), _dec11 = property({
        type: AudioClip,
        tooltip: 'Musik latar (loop).'
      }), _dec12 = property({
        range: [0, 1, 0.05],
        slide: true
      }), _dec13 = property({
        type: AudioClip,
        tooltip: 'Klik tombol UI.'
      }), _dec14 = property({
        type: AudioClip,
        tooltip: 'Tile dipilih.'
      }), _dec15 = property({
        type: AudioClip,
        tooltip: 'Pasangan cocok.'
      }), _dec16 = property({
        type: AudioClip,
        tooltip: 'Jalur gagal / power-up habis.'
      }), _dec17 = property({
        type: AudioClip,
        tooltip: 'Combo x2 ke atas.'
      }), _dec18 = property({
        type: AudioClip,
        tooltip: 'Hint dipakai.'
      }), _dec19 = property({
        type: AudioClip,
        tooltip: 'Papan diacak.'
      }), _dec20 = property({
        type: AudioClip,
        tooltip: 'Detik terakhir sebelum waktu habis.'
      }), _dec21 = property({
        type: AudioClip,
        tooltip: 'Titik terbang tiba di skor.'
      }), _dec22 = property({
        type: AudioClip,
        tooltip: 'Papan bersih (menang).'
      }), _dec23 = property({
        type: AudioClip,
        tooltip: 'Waktu habis (kalah).'
      }), _dec24 = property({
        type: [DifficultyConfig],
        tooltip: 'Urutan: 0 = Easy, 1 = Medium, 2 = Hard. Index ini dipakai Custom Event Data tombol difficulty.'
      }), _dec25 = property({
        min: 0,
        step: 1,
        tooltip: 'Difficulty yang dimainkan: 0 = Easy, 1 = Medium, 2 = Hard (index array Difficulties).'
      }), _dec26 = property({
        min: 10,
        tooltip: 'Waktu awal (detik).'
      }), _dec27 = property({
        min: 0,
        tooltip: 'Tambahan waktu setiap match (detik).'
      }), _dec28 = property({
        min: 0,
        tooltip: 'Skor match tanpa combo.'
      }), _dec29 = property({
        min: 0,
        tooltip: 'Skor match saat combo aktif (x2 ke atas).'
      }), _dec30 = property({
        min: 0.5,
        tooltip: 'Jendela combo sejak match terakhir (detik).'
      }), _dec31 = property({
        min: 0,
        tooltip: 'Bonus akhir per detik tersisa saat menang.'
      }), _dec32 = property({
        min: 0,
        step: 1
      }), _dec33 = property({
        min: 0,
        step: 1
      }), _dec34 = property({
        min: 1,
        tooltip: 'Detik diam sebelum tombol Hint berdenyut.'
      }), _dec35 = property({
        min: 0,
        tooltip: 'Sisa detik saat peringatan waktu mulai.'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GameRoot, _Component);
        function GameRoot() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "gameplayPage", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tileFrames", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tileColors", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tilePrefab", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sparkFrame", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pointFrame", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "matchParticlePrefab", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmSource", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sfxSource", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmClip", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgmVolume", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "clickSfx", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectSfx", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "matchSfx", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "errorSfx", _descriptor15, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "comboSfx", _descriptor16, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hintSfx", _descriptor17, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "shuffleSfx", _descriptor18, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeWarningSfx", _descriptor19, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pointSfx", _descriptor20, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "winSfx", _descriptor21, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "loseSfx", _descriptor22, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "difficulties", _descriptor23, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "difficultyIndex", _descriptor24, _assertThisInitialized(_this));
          // ----- Aturan (angka dari game asli) -----
          _initializerDefineProperty(_this, "startSeconds", _descriptor25, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeBonusPerMatch", _descriptor26, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "matchScore", _descriptor27, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "comboScore", _descriptor28, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "comboWindow", _descriptor29, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "finalBonusPerSecond", _descriptor30, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hintsPerRound", _descriptor31, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "shufflesPerRound", _descriptor32, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "idleHintSeconds", _descriptor33, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "warningSeconds", _descriptor34, _assertThisInitialized(_this));
          _this.bestScoreKey = 'brainrot_onet_best_';
          return _this;
        }
        var _proto = GameRoot.prototype;
        _proto.onLoad = function onLoad() {
          this.gameplayPage.node.on(GameplayPage.ROUND_FINISHED, this.onRoundFinished, this);
        };
        _proto.start = function start() {
          this.playBgm();
          this.startGame();
        };
        _proto.onDestroy = function onDestroy() {
          var _this$gameplayPage;
          (_this$gameplayPage = this.gameplayPage) == null || (_this$gameplayPage = _this$gameplayPage.node) == null || _this$gameplayPage.off(GameplayPage.ROUND_FINISHED, this.onRoundFinished, this);
        }

        // ===== Alur layar (dipanggil dari Button Click Events) =====

        // Memulai ronde dengan difficulty dari slot Difficulty Index.
        ;

        _proto.startGame = function startGame() {
          this.difficultyIndex = Math.max(0, Math.min(this.difficultyIndex, this.difficulties.length - 1));
          this.gameplayPage.node.active = true;
          this.gameplayPage.startRound(this.buildSetup());
        }

        // Main lagi dengan difficulty yang sama.
        ;

        _proto.restartGame = function restartGame() {
          this.playSfx('click');
          this.startGame();
        };
        _proto.playSfx = function playSfx(name) {
          var clip = this.clipFor(name);
          if (clip && this.sfxSource) this.sfxSource.playOneShot(clip, 1);
        }

        // ===== Internal =====
        ;

        _proto.buildSetup = function buildSetup() {
          var _this$difficulties$th,
            _this2 = this;
          var difficulty = (_this$difficulties$th = this.difficulties[this.difficultyIndex]) != null ? _this$difficulties$th : new DifficultyConfig();
          var rules = {
            startSeconds: this.startSeconds,
            timeBonusPerMatch: this.timeBonusPerMatch,
            matchScore: this.matchScore,
            comboScore: this.comboScore,
            comboWindow: this.comboWindow,
            finalBonusPerSecond: this.finalBonusPerSecond,
            hintsPerRound: this.hintsPerRound,
            shufflesPerRound: this.shufflesPerRound,
            idleHintSeconds: this.idleHintSeconds,
            warningSeconds: this.warningSeconds
          };
          return {
            difficulty: difficulty,
            tileFrames: this.tileFrames,
            tileColors: this.tileColors,
            tilePrefab: this.tilePrefab,
            sparkFrame: this.sparkFrame,
            pointFrame: this.pointFrame,
            matchParticlePrefab: this.matchParticlePrefab,
            rules: rules,
            playSfx: function playSfx(name) {
              return _this2.playSfx(name);
            }
          };
        };
        _proto.onRoundFinished = function onRoundFinished(stats) {
          var _this3 = this;
          var finalScore = stats.score + stats.timeBonus;
          var key = this.bestScoreKey + this.difficultyIndex;
          var previousBest = Number(sys.localStorage.getItem(key) || '0');
          var isNewBest = finalScore > previousBest;
          if (isNewBest) sys.localStorage.setItem(key, String(finalScore));
          var result = _extends({}, stats, {
            finalScore: finalScore,
            bestScore: Math.max(previousBest, finalScore),
            isNewBest: isNewBest
          });
          this.scheduleOnce(function () {
            return _this3.gameplayPage.showRoundEnd(result);
          }, 0.3);
        };
        _proto.playBgm = function playBgm() {
          if (!this.bgmSource || !this.bgmClip) return;
          this.bgmSource.clip = this.bgmClip;
          this.bgmSource.loop = true;
          this.bgmSource.volume = this.bgmVolume;
          this.bgmSource.play();
        };
        _proto.clipFor = function clipFor(name) {
          switch (name) {
            case 'click':
              return this.clickSfx;
            case 'select':
              return this.selectSfx;
            case 'match':
              return this.matchSfx;
            case 'error':
              return this.errorSfx;
            case 'combo':
              return this.comboSfx;
            case 'hint':
              return this.hintSfx;
            case 'shuffle':
              return this.shuffleSfx;
            case 'timeWarning':
              return this.timeWarningSfx;
            case 'point':
              return this.pointSfx;
            case 'win':
              return this.winSfx;
            case 'lose':
              return this.loseSfx;
          }
        };
        return GameRoot;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "gameplayPage", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "tileFrames", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "tileColors", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "tilePrefab", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "sparkFrame", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "pointFrame", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "matchParticlePrefab", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "bgmSource", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "sfxSource", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "bgmClip", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "bgmVolume", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.4;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "clickSfx", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "selectSfx", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "matchSfx", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "errorSfx", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "comboSfx", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "hintSfx", [_dec18], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "shuffleSfx", [_dec19], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "timeWarningSfx", [_dec20], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor20 = _applyDecoratedDescriptor(_class2.prototype, "pointSfx", [_dec21], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor21 = _applyDecoratedDescriptor(_class2.prototype, "winSfx", [_dec22], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor22 = _applyDecoratedDescriptor(_class2.prototype, "loseSfx", [_dec23], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor23 = _applyDecoratedDescriptor(_class2.prototype, "difficulties", [_dec24], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor24 = _applyDecoratedDescriptor(_class2.prototype, "difficultyIndex", [_dec25], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor25 = _applyDecoratedDescriptor(_class2.prototype, "startSeconds", [_dec26], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 120;
        }
      }), _descriptor26 = _applyDecoratedDescriptor(_class2.prototype, "timeBonusPerMatch", [_dec27], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor27 = _applyDecoratedDescriptor(_class2.prototype, "matchScore", [_dec28], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _descriptor28 = _applyDecoratedDescriptor(_class2.prototype, "comboScore", [_dec29], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 30;
        }
      }), _descriptor29 = _applyDecoratedDescriptor(_class2.prototype, "comboWindow", [_dec30], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      }), _descriptor30 = _applyDecoratedDescriptor(_class2.prototype, "finalBonusPerSecond", [_dec31], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor31 = _applyDecoratedDescriptor(_class2.prototype, "hintsPerRound", [_dec32], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor32 = _applyDecoratedDescriptor(_class2.prototype, "shufflesPerRound", [_dec33], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor33 = _applyDecoratedDescriptor(_class2.prototype, "idleHintSeconds", [_dec34], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      }), _descriptor34 = _applyDecoratedDescriptor(_class2.prototype, "warningSeconds", [_dec35], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LinkLine.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _createForOfIteratorHelperLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Graphics, UIOpacity, Tween, tween, Color, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Graphics = module.Graphics;
      UIOpacity = module.UIOpacity;
      Tween = module.Tween;
      tween = module.tween;
      Color = module.Color;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "5d605orrN5JzZZCeyaJI6zZ", "LinkLine", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // Komponen garis penghubung saat match. Menggambar garis glow mengikuti jalur,
      // titik bulat di ujung dan di setiap belokan, lalu memudar.
      var LinkLine = exports('LinkLine', (_dec = ccclass('LinkLine'), _dec2 = property({
        type: Graphics,
        tooltip: 'Komponen Graphics tempat garis digambar.'
      }), _dec3 = property({
        tooltip: 'Warna inti garis.'
      }), _dec4 = property({
        tooltip: 'Warna glow di belakang garis.'
      }), _dec5 = property({
        tooltip: 'Warna titik di ujung dan belokan.'
      }), _dec6 = property({
        min: 1,
        tooltip: 'Tebal inti garis (px).'
      }), _dec7 = property({
        min: 0,
        tooltip: 'Lama garis tampil penuh sebelum memudar (detik).'
      }), _dec8 = property({
        min: 0.05,
        tooltip: 'Lama garis memudar (detik).'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LinkLine, _Component);
        function LinkLine() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "graphics", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineColor", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "glowColor", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "dotColor", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineWidth", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "holdSeconds", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fadeSeconds", _descriptor7, _assertThisInitialized(_this));
          _this.opacity = null;
          return _this;
        }
        var _proto = LinkLine.prototype;
        // points dalam koordinat lokal node ini.
        _proto.show = function show(points) {
          var _this$opacity, _this$getComponent;
          var g = this.graphics;
          var opacity = (_this$opacity = this.opacity) != null ? _this$opacity : this.opacity = (_this$getComponent = this.getComponent(UIOpacity)) != null ? _this$getComponent : this.addComponent(UIOpacity);
          Tween.stopAllByTarget(opacity);
          opacity.opacity = 255;
          g.clear();
          g.lineCap = Graphics.LineCap.ROUND;
          g.lineJoin = Graphics.LineJoin.ROUND;
          for (var _iterator = _createForOfIteratorHelperLoose([[this.glowColor, this.lineWidth * 2.4], [this.lineColor, this.lineWidth]]), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              color = _step$value[0],
              width = _step$value[1];
            g.strokeColor = color;
            g.lineWidth = width;
            g.moveTo(points[0].x, points[0].y);
            for (var _iterator3 = _createForOfIteratorHelperLoose(points.slice(1)), _step3; !(_step3 = _iterator3()).done;) {
              var p = _step3.value;
              g.lineTo(p.x, p.y);
            }
            g.stroke();
          }
          g.fillColor = this.dotColor;
          for (var _iterator2 = _createForOfIteratorHelperLoose(points), _step2; !(_step2 = _iterator2()).done;) {
            var _p = _step2.value;
            g.circle(_p.x, _p.y, this.lineWidth * 1.3);
            g.fill();
          }
          tween(opacity).delay(this.holdSeconds).to(this.fadeSeconds, {
            opacity: 0
          }).call(function () {
            return g.clear();
          }).start();
        };
        _proto.clear = function clear() {
          if (this.opacity) Tween.stopAllByTarget(this.opacity);
          this.graphics.clear();
        };
        return LinkLine;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "graphics", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "lineColor", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 105, 180, 255);
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "glowColor", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 255, 255, 170);
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "dotColor", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 70, 160, 255);
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "lineWidth", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 6;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "holdSeconds", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.2;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "fadeSeconds", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.2;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/main", ['./ComboBadge.ts', './FloatingText.ts', './GameConfig.ts', './GameRoot.ts', './GameplayPage.ts', './LinkLine.ts', './MatchEffects.ts', './OnetBoard.ts', './OnetTile.ts', './PowerUpButton.ts', './UiTweens.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/MatchEffects.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, instantiate, ParticleSystem2D, Color, UITransform, Vec3, tween, UIOpacity, Sprite, Node, Layers, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      instantiate = module.instantiate;
      ParticleSystem2D = module.ParticleSystem2D;
      Color = module.Color;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
      tween = module.tween;
      UIOpacity = module.UIOpacity;
      Sprite = module.Sprite;
      Node = module.Node;
      Layers = module.Layers;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "a7b20KrpQhCNZyXwleZeCWQ", "MatchEffects", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // Lapisan efek visual di atas papan: percikan saat tile hilang, titik yang terbang
      // melengkung ke skor, kilatan saat shuffle. Gambar dan prefab efek diisi dari GameRoot.
      var MatchEffects = exports('MatchEffects', (_dec = ccclass('MatchEffects'), _dec2 = property({
        min: 1,
        step: 1,
        tooltip: 'Jumlah percikan per tile yang hilang.'
      }), _dec3 = property({
        tooltip: 'Jarak sebar percikan (px).'
      }), _dec4 = property({
        tooltip: 'Ukuran percikan (px).'
      }), _dec5 = property({
        tooltip: 'Ukuran titik terbang (px).'
      }), _dec6 = property({
        min: 0.1,
        tooltip: 'Lama titik terbang ke skor (detik).'
      }), _dec7 = property({
        min: 0.1,
        tooltip: 'Lama partikel prefab sebelum dihapus (detik).'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(MatchEffects, _Component);
        function MatchEffects() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "sparkCount", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sparkDistance", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sparkSize", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "pointSize", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "flySeconds", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "particleLifetime", _descriptor6, _assertThisInitialized(_this));
          _this.sparkFrame = null;
          _this.pointFrame = null;
          _this.particlePrefab = null;
          _this.pool = [];
          return _this;
        }
        var _proto = MatchEffects.prototype;
        // Dipanggil GameplayPage setiap ronde dengan aset dari Inspector GameRoot.
        _proto.setup = function setup(sparkFrame, pointFrame, particlePrefab) {
          this.sparkFrame = sparkFrame;
          this.pointFrame = pointFrame != null ? pointFrame : sparkFrame;
          this.particlePrefab = particlePrefab;
        }

        // Percikan menyebar dari worldPos. Jika prefab partikel diisi, prefab itu juga diputar.
        ;

        _proto.burst = function burst(worldPos, color) {
          var _this2 = this;
          if (this.particlePrefab) {
            var _fx$getComponent;
            var fx = instantiate(this.particlePrefab);
            fx.parent = this.node;
            fx.setWorldPosition(worldPos);
            (_fx$getComponent = fx.getComponent(ParticleSystem2D)) == null || _fx$getComponent.resetSystem();
            this.scheduleOnce(function () {
              return fx.destroy();
            }, this.particleLifetime);
          }
          if (!this.sparkFrame) return;
          var _loop = function _loop() {
            var spark = _this2.take(_this2.sparkFrame, _this2.sparkSize * (0.6 + Math.random() * 0.6), color);
            spark.setWorldPosition(worldPos);
            var angle = Math.PI * 2 * i / _this2.sparkCount + Math.random() * 0.5;
            var distance = _this2.sparkDistance * (0.6 + Math.random() * 0.5);
            var target = spark.position.clone().add3f(Math.cos(angle) * distance, Math.sin(angle) * distance, 0);
            var opacity = spark.getComponent(UIOpacity);
            tween(spark).to(0.35, {
              position: target,
              scale: new Vec3(0.2, 0.2, 1),
              angle: 180
            }, {
              easing: 'quadOut'
            }).call(function () {
              return _this2.release(spark);
            }).start();
            tween(opacity).delay(0.15).to(0.2, {
              opacity: 0
            }).start();
          };
          for (var i = 0; i < this.sparkCount; i++) {
            _loop();
          }
        }

        // Titik terbang melengkung (kurva bezier) dari fromWorld ke toWorld, lalu onArrive dipanggil.
        ;

        _proto.flyPoint = function flyPoint(fromWorld, toWorld, onArrive, delay) {
          var _this3 = this;
          if (delay === void 0) {
            delay = 0;
          }
          var frame = this.pointFrame;
          if (!frame) {
            this.scheduleOnce(onArrive, delay + this.flySeconds);
            return;
          }
          var point = this.take(frame, this.pointSize, Color.WHITE);
          var transform = this.node.getComponent(UITransform);
          var start = transform.convertToNodeSpaceAR(fromWorld);
          var end = transform.convertToNodeSpaceAR(toWorld);
          var side = Math.random() < 0.5 ? -1 : 1;
          var control = new Vec3((start.x + end.x) / 2 + side * 140, Math.max(start.y, end.y) + 80, 0);
          point.setPosition(start);
          point.setScale(Vec3.ZERO);
          var state = {
            t: 0
          };
          var pos = new Vec3();
          tween(point).delay(delay).to(0.12, {
            scale: new Vec3(1.2, 1.2, 1)
          }, {
            easing: 'backOut'
          }).start();
          tween(state).delay(delay + 0.1).to(this.flySeconds, {
            t: 1
          }, {
            easing: 'sineIn',
            onUpdate: function onUpdate() {
              var t = state.t;
              var u = 1 - t;
              pos.set(u * u * start.x + 2 * u * t * control.x + t * t * end.x, u * u * start.y + 2 * u * t * control.y + t * t * end.y, 0);
              point.setPosition(pos);
              point.angle = t * 360;
            }
          }).call(function () {
            _this3.release(point);
            _this3.ring(toWorld);
            onArrive();
          }).start();
        }

        // Kilatan putih membesar (dipakai saat titik tiba di skor dan saat shuffle).
        ;

        _proto.ring = function ring(worldPos, size) {
          var _this4 = this;
          if (size === void 0) {
            size = 60;
          }
          if (!this.sparkFrame) return;
          var flash = this.take(this.sparkFrame, size, Color.WHITE);
          flash.setWorldPosition(worldPos);
          flash.setScale(new Vec3(0.3, 0.3, 1));
          var opacity = flash.getComponent(UIOpacity);
          tween(flash).to(0.3, {
            scale: new Vec3(1.8, 1.8, 1)
          }, {
            easing: 'quadOut'
          }).call(function () {
            return _this4.release(flash);
          }).start();
          tween(opacity).to(0.3, {
            opacity: 0
          }).start();
        };
        _proto.clearAll = function clearAll() {
          for (var _i = 0, _arr = [].concat(this.node.children); _i < _arr.length; _i++) {
            var child = _arr[_i];
            if (child.active && this.pool.indexOf(child) < 0 && child.getComponent(Sprite)) this.release(child);
          }
          this.unscheduleAllCallbacks();
        };
        _proto.take = function take(frame, size, color) {
          var node = this.pool.pop();
          if (!node) {
            node = new Node('fx');
            node.layer = Layers.Enum.UI_2D;
            node.addComponent(UITransform);
            var _sprite = node.addComponent(Sprite);
            _sprite.sizeMode = Sprite.SizeMode.CUSTOM;
            node.addComponent(UIOpacity);
          }
          node.parent = this.node;
          node.active = true;
          node.angle = 0;
          node.setScale(Vec3.ONE);
          node.getComponent(UITransform).setContentSize(size, size);
          var sprite = node.getComponent(Sprite);
          sprite.spriteFrame = frame;
          sprite.color = color;
          node.getComponent(UIOpacity).opacity = 255;
          return node;
        };
        _proto.release = function release(node) {
          node.active = false;
          if (this.pool.indexOf(node) < 0) this.pool.push(node);
        };
        return MatchEffects;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "sparkCount", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "sparkDistance", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 55;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "sparkSize", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 18;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "pointSize", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 30;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "flySeconds", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.6;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "particleLifetime", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/OnetBoard.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "54802eDF/BLX5xQaoc83dU+", "OnetBoard", undefined); // Logika papan Onet tanpa tampilan: isi sel, cek jalur maksimal 2 belokan, cari pasangan, dan acak.
      // Kelas ini bukan komponen, jadi bisa diuji terpisah dari scene.
      var EMPTY = exports('EMPTY', -1);
      var OnetBoard = exports('OnetBoard', /*#__PURE__*/function () {
        function OnetBoard() {
          this.cells = [];
          this.rowCount = 0;
          this.columnCount = 0;
        }
        var _proto = OnetBoard.prototype;
        _proto.kindAt = function kindAt(index) {
          var _this$cells$index;
          return (_this$cells$index = this.cells[index]) != null ? _this$cells$index : EMPTY;
        }

        // Membuat papan baru. Jenis dipilih acak dari kindPool, lalu dibagi rata ke semua pasangan.
        ;

        _proto.reset = function reset(rows, columns, kindCount, kindPool) {
          if (rows * columns % 2 !== 0) throw new Error('Jumlah sel papan harus genap.');
          this.rowCount = rows;
          this.columnCount = columns;
          this.cells = Array(rows * columns).fill(0);
          var pairCount = rows * columns / 2;
          var chosen = this.randomize(Array.from({
            length: kindPool
          }, function (_, i) {
            return i;
          })).slice(0, Math.max(1, Math.min(kindCount, kindPool)));
          var pairKinds = Array.from({
            length: pairCount
          }, function (_, i) {
            return chosen[i % chosen.length];
          });
          this.deal(this.randomize(pairKinds));
        }

        // Mengacak tile tersisa ke sel acak di seluruh papan (termasuk sel yang tadinya kosong), seperti game asli.
        ;

        _proto.shuffle = function shuffle() {
          var _this = this;
          var kinds = this.occupied().map(function (index) {
            return _this.cells[index];
          });
          var pairKinds = [];
          var counts = new Map();
          for (var _iterator = _createForOfIteratorHelperLoose(kinds), _step; !(_step = _iterator()).done;) {
            var _counts$get;
            var kind = _step.value;
            counts.set(kind, ((_counts$get = counts.get(kind)) != null ? _counts$get : 0) + 1);
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(counts), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              _kind = _step2$value[0],
              count = _step2$value[1];
            for (var i = 0; i < count / 2; i++) pairKinds.push(_kind);
          }
          var targets = this.randomize(this.cells.map(function (_, index) {
            return index;
          })).slice(0, kinds.length);
          this.cells.fill(EMPTY);
          for (var _iterator3 = _createForOfIteratorHelperLoose(targets), _step3; !(_step3 = _iterator3()).done;) {
            var index = _step3.value;
            this.cells[index] = 0;
          }
          this.deal(this.randomize(pairKinds));
        };
        _proto.match = function match(first, second) {
          if (first === second || this.cells[first] === EMPTY || this.cells[first] !== this.cells[second]) return null;
          var path = this.findPath(first, second);
          return path ? {
            first: first,
            second: second,
            path: path
          } : null;
        }

        // Mencari satu pasangan yang bisa dihubungkan (dipakai Hint dan cek papan buntu).
        ;

        _proto.findMatch = function findMatch() {
          var byKind = new Map();
          for (var _iterator4 = _createForOfIteratorHelperLoose(this.occupied()), _step4; !(_step4 = _iterator4()).done;) {
            var _byKind$get;
            var index = _step4.value;
            var list = (_byKind$get = byKind.get(this.cells[index])) != null ? _byKind$get : [];
            for (var _iterator5 = _createForOfIteratorHelperLoose(list), _step5; !(_step5 = _iterator5()).done;) {
              var other = _step5.value;
              var found = this.match(other, index);
              if (found) return found;
            }
            list.push(index);
            byKind.set(this.cells[index], list);
          }
          return null;
        };
        _proto.remove = function remove(_ref) {
          var first = _ref.first,
            second = _ref.second;
          this.cells[first] = EMPTY;
          this.cells[second] = EMPTY;
        };
        _proto.point = function point(index) {
          return {
            row: Math.floor(index / this.columnCount),
            col: index % this.columnCount
          };
        }

        // Mensimulasikan satu solusi lengkap pada sel terisi, lalu memberi jenis sesuai urutan solusi.
        // Hasilnya papan selalu bisa diselesaikan.
        ;

        _proto.deal = function deal(pairKinds) {
          var positions = this.randomize(this.occupied());
          var solution = [];
          while (positions.length) {
            var pair = this.findOpenPair(positions);
            if (!pair) throw new Error('Papan Onet memiliki sel tanpa pasangan.');
            solution.push(pair);
            this.cells[pair[0]] = EMPTY;
            this.cells[pair[1]] = EMPTY;
            positions.splice(positions.indexOf(pair[0]), 1);
            positions.splice(positions.indexOf(pair[1]), 1);
          }
          for (var _iterator6 = _createForOfIteratorHelperLoose(solution.entries()), _step6; !(_step6 = _iterator6()).done;) {
            var _step6$value = _step6.value,
              i = _step6$value[0],
              _step6$value$ = _step6$value[1],
              first = _step6$value$[0],
              second = _step6$value$[1];
            this.cells[first] = pairKinds[i];
            this.cells[second] = pairKinds[i];
          }
        };
        _proto.findOpenPair = function findOpenPair(positions) {
          for (var i = 0; i < positions.length; i++) {
            for (var j = i + 1; j < positions.length; j++) {
              if (this.findPath(positions[i], positions[j], false)) return [positions[i], positions[j]];
            }
          }
          return null;
        }

        // shortest = true memilih rute terpendek untuk digambar; false berhenti di rute pertama (lebih cepat).
        ;

        _proto.findPath = function findPath(first, second, shortest) {
          var _this2 = this;
          if (shortest === void 0) {
            shortest = true;
          }
          var a = this.point(first);
          var b = this.point(second);
          var at = function at(row, col) {
            return {
              row: row,
              col: col
            };
          };
          var routes = [[a, b], [a, at(a.row, b.col), b], [a, at(b.row, a.col), b]];
          // Rute 2 belokan, termasuk satu baris/kolom kosong di luar setiap tepi.
          for (var col = -1; col <= this.columnCount; col++) {
            if (col !== a.col && col !== b.col) routes.push([a, at(a.row, col), at(b.row, col), b]);
          }
          for (var row = -1; row <= this.rowCount; row++) {
            if (row !== a.row && row !== b.row) routes.push([a, at(row, a.col), at(row, b.col), b]);
          }
          var best = null;
          var bestLength = Infinity;
          var _loop = function _loop() {
              var route = _routes[_i];
              if (!route.slice(1).every(function (end, i) {
                return _this2.clearSegment(route[i], end, first, second);
              })) return 0; // continue
              if (!shortest) return {
                v: route
              };
              var length = route.slice(1).reduce(function (sum, end, i) {
                return sum + Math.abs(end.row - route[i].row) + Math.abs(end.col - route[i].col);
              }, 0);
              if (length < bestLength) {
                best = route;
                bestLength = length;
              }
            },
            _ret;
          for (var _i = 0, _routes = routes; _i < _routes.length; _i++) {
            _ret = _loop();
            if (_ret === 0) continue;
            if (_ret) return _ret.v;
          }
          return best;
        };
        _proto.clearSegment = function clearSegment(a, b, first, second) {
          if (a.row !== b.row && a.col !== b.col) return false;
          var dr = Math.sign(b.row - a.row);
          var dc = Math.sign(b.col - a.col);
          var length = Math.abs(b.row - a.row) + Math.abs(b.col - a.col);
          for (var step = 0; step <= length; step++) {
            var row = a.row + step * dr;
            var col = a.col + step * dc;
            if (row < 0 || row >= this.rowCount || col < 0 || col >= this.columnCount) continue;
            var index = row * this.columnCount + col;
            if (index !== first && index !== second && this.cells[index] !== EMPTY) return false;
          }
          return true;
        };
        _proto.occupied = function occupied() {
          var result = [];
          this.cells.forEach(function (kind, index) {
            if (kind !== EMPTY) result.push(index);
          });
          return result;
        };
        _proto.randomize = function randomize(items) {
          for (var i = items.length - 1; i > 0; i--) {
            var r = Math.floor(Math.random() * (i + 1));
            var _ref2 = [items[r], items[i]];
            items[i] = _ref2[0];
            items[r] = _ref2[1];
          }
          return items;
        };
        _createClass(OnetBoard, [{
          key: "rows",
          get: function get() {
            return this.rowCount;
          }
        }, {
          key: "columns",
          get: function get() {
            return this.columnCount;
          }
        }, {
          key: "size",
          get: function get() {
            return this.cells.length;
          }
        }, {
          key: "remainingPairs",
          get: function get() {
            return this.occupied().length / 2;
          }
        }]);
        return OnetBoard;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/OnetTile.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _createClass, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, Node, Sprite, Vec3, tween, Tween, UIOpacity, Color, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      Node = module.Node;
      Sprite = module.Sprite;
      Vec3 = module.Vec3;
      tween = module.tween;
      Tween = module.Tween;
      UIOpacity = module.UIOpacity;
      Color = module.Color;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "0cd52N5rxlGwYESblX386QH", "OnetTile", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // Komponen untuk SATU tile di papan. Semua animasi tile ada di sini:
      // muncul (pop), dipilih (tekan), hint (goyang + glow), salah (geser kiri-kanan), dan hilang.
      var OnetTile = exports('OnetTile', (_dec = ccclass('OnetTile'), _dec2 = property({
        type: Button,
        tooltip: 'Button di root tile untuk menerima ketukan.'
      }), _dec3 = property({
        type: Node,
        tooltip: 'Node badan tile (bingkai + ikon). Node ini yang dianimasikan.'
      }), _dec4 = property({
        type: Sprite,
        tooltip: 'Sprite latar tile. Warnanya diganti sesuai jenis karakter.'
      }), _dec5 = property({
        type: Sprite,
        tooltip: 'Sprite ikon karakter.'
      }), _dec6 = property({
        type: Sprite,
        tooltip: 'Sprite bingkai sorotan (pilih, hint, salah).'
      }), _dec7 = property({
        tooltip: 'Warna bingkai saat tile dipilih.'
      }), _dec8 = property({
        tooltip: 'Warna bingkai saat hint.'
      }), _dec9 = property({
        tooltip: 'Warna bingkai saat jalur gagal.'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(OnetTile, _Component);
        function OnetTile() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "button", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "face", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "faceSprite", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "outline", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectedColor", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hintColor", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "wrongColor", _descriptor8, _assertThisInitialized(_this));
          _this.hinting = false;
          return _this;
        }
        var _proto = OnetTile.prototype;
        // Mengisi tile dengan gambar dan warna jenisnya, atau mengosongkannya.
        _proto.setKind = function setKind(frame, color) {
          this.stopFaceTweens();
          this.face.active = frame !== null;
          this.button.interactable = frame !== null;
          this.face.setScale(Vec3.ONE);
          this.face.angle = 0;
          this.faceOpacity().opacity = 255;
          this.setOutline(null);
          this.hinting = false;
          if (frame) this.icon.spriteFrame = frame;
          if (color) this.faceSprite.color = color;
        }

        // Pop saat ronde dimulai: scale 0 -> 1,27 -> 1 (0,25 detik), sama dengan clip tile_show asli.
        ;

        _proto.playShow = function playShow(delay) {
          if (this.isEmpty) return;
          this.face.setScale(Vec3.ZERO);
          tween(this.face).delay(delay).to(0.17, {
            scale: new Vec3(1.27, 1.27, 1)
          }, {
            easing: 'quadOut'
          }).to(0.08, {
            scale: Vec3.ONE
          }, {
            easing: 'quadIn'
          }).start();
        }

        // Tile dipilih: badan ditekan 1 -> 0,88 -> 1 dan bingkai pink menyala.
        ;

        _proto.setSelected = function setSelected(selected) {
          var _this2 = this;
          if (this.isEmpty) return;
          if (!selected) {
            this.setOutline(this.hinting ? this.hintColor : null);
            return;
          }
          this.setOutline(this.selectedColor);
          Tween.stopAllByTarget(this.face);
          this.face.setScale(Vec3.ONE);
          tween(this.face).to(0.08, {
            scale: new Vec3(0.88, 0.88, 1)
          }).to(0.09, {
            scale: Vec3.ONE
          }, {
            easing: 'backOut'
          }).call(function () {
            if (_this2.hinting) _this2.loopHint();
          }).start();
        }

        // Hint: tile membesar, bergoyang, lalu kembali, berulang sampai dipasangkan.
        ;

        _proto.setHint = function setHint(on) {
          if (this.isEmpty || this.hinting === on) return;
          this.hinting = on;
          this.stopFaceTweens();
          this.face.setScale(Vec3.ONE);
          this.face.angle = 0;
          this.setOutline(on ? this.hintColor : null);
          if (on) this.loopHint();
        }

        // Jalur gagal: tile bergeser kiri-kanan cepat dan bingkai merah sebentar.
        ;

        _proto.playWrong = function playWrong() {
          var _this3 = this;
          if (this.isEmpty) return;
          this.setOutline(this.wrongColor);
          Tween.stopAllByTarget(this.face);
          this.face.setPosition(Vec3.ZERO);
          tween(this.face).by(0.04, {
            position: new Vec3(-6, 0, 0)
          }).by(0.08, {
            position: new Vec3(12, 0, 0)
          }).by(0.08, {
            position: new Vec3(-12, 0, 0)
          }).by(0.04, {
            position: new Vec3(6, 0, 0)
          }).call(function () {
            return _this3.setOutline(_this3.hinting ? _this3.hintColor : null);
          }).start();
        }

        // Tile hilang: membesar sedikit lalu mengecil ke 0 sambil memudar (0,25 detik).
        ;

        _proto.playHide = function playHide(onDone) {
          var _this4 = this;
          this.hinting = false;
          this.button.interactable = false;
          this.stopFaceTweens();
          this.setOutline(this.selectedColor);
          var opacity = this.faceOpacity();
          tween(opacity).to(0.25, {
            opacity: 0
          }).start();
          tween(this.face).to(0.08, {
            scale: new Vec3(1.15, 1.15, 1)
          }).to(0.17, {
            scale: Vec3.ZERO
          }, {
            easing: 'backIn'
          }).call(function () {
            _this4.face.active = false;
            _this4.setOutline(null);
            onDone == null || onDone();
          }).start();
        };
        _proto.loopHint = function loopHint() {
          Tween.stopAllByTarget(this.face);
          tween(this.face).to(0.5, {
            scale: new Vec3(1.2, 1.2, 1)
          }, {
            easing: 'sineOut'
          }).to(0.09, {
            angle: 15
          }).to(0.18, {
            angle: -15
          }).to(0.1, {
            angle: 0
          }).to(1.13, {
            scale: Vec3.ONE
          }, {
            easing: 'sineInOut'
          }).union().repeatForever().start();
        };
        _proto.setOutline = function setOutline(color) {
          this.outline.enabled = color !== null;
          if (color) this.outline.color = color;
        };
        _proto.stopFaceTweens = function stopFaceTweens() {
          Tween.stopAllByTarget(this.face);
          var opacity = this.face.getComponent(UIOpacity);
          if (opacity) Tween.stopAllByTarget(opacity);
          this.face.setPosition(Vec3.ZERO);
        };
        _proto.faceOpacity = function faceOpacity() {
          var _this$face$getCompone;
          return (_this$face$getCompone = this.face.getComponent(UIOpacity)) != null ? _this$face$getCompone : this.face.addComponent(UIOpacity);
        };
        _createClass(OnetTile, [{
          key: "isEmpty",
          get: function get() {
            return !this.face.active;
          }
        }]);
        return OnetTile;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "button", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "face", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "faceSprite", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "outline", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "selectedColor", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 105, 180, 255);
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "hintColor", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 214, 64, 255);
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "wrongColor", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(250, 91, 128, 255);
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PowerUpButton.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Button, Label, Node, Tween, Vec3, tween, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Button = module.Button;
      Label = module.Label;
      Node = module.Node;
      Tween = module.Tween;
      Vec3 = module.Vec3;
      tween = module.tween;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "e16c6ADkhdGJoOwdXyepH5T", "PowerUpButton", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      // Tombol power-up (Hint atau Shuffle) dengan badge jumlah dan animasi denyut.
      var PowerUpButton = exports('PowerUpButton', (_dec = ccclass('PowerUpButton'), _dec2 = property({
        type: Button,
        tooltip: 'Button yang ditekan pemain.'
      }), _dec3 = property({
        type: Label,
        tooltip: 'Label angka sisa pemakaian.'
      }), _dec4 = property({
        type: Node,
        tooltip: 'Node yang berdenyut (biasanya node tombol ini).'
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PowerUpButton, _Component);
        function PowerUpButton() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "button", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "countLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "body", _descriptor3, _assertThisInitialized(_this));
          _this.pulsing = false;
          return _this;
        }
        var _proto = PowerUpButton.prototype;
        _proto.setCount = function setCount(count, interactable) {
          if (this.countLabel.string !== String(count)) {
            this.countLabel.string = String(count);
            // Badge angka "melompat" saat jumlah berubah.
            var badge = this.countLabel.node;
            Tween.stopAllByTarget(badge);
            badge.setScale(Vec3.ONE);
            tween(badge).to(0.1, {
              scale: new Vec3(1.4, 1.4, 1)
            }).to(0.15, {
              scale: Vec3.ONE
            }, {
              easing: 'backOut'
            }).start();
          }
          this.button.interactable = interactable;
          if (!interactable) this.setPulse(false);
        }

        // Denyut saat pemain diam: scale 1 -> 1,2 -> 0,98 -> 1 (0,92 detik), seperti btn_power_goyang asli.
        ;

        _proto.setPulse = function setPulse(on) {
          if (this.pulsing === on) return;
          this.pulsing = on;
          Tween.stopAllByTarget(this.body);
          this.body.setScale(Vec3.ONE);
          if (!on) return;
          tween(this.body).to(0.33, {
            scale: new Vec3(1.2, 1.2, 1)
          }, {
            easing: 'sineOut'
          }).to(0.42, {
            scale: new Vec3(0.98, 0.98, 1)
          }, {
            easing: 'sineInOut'
          }).to(0.17, {
            scale: Vec3.ONE
          }).delay(0.3).union().repeatForever().start();
        }

        // Ketukan pada tombol: memantul singkat.
        ;

        _proto.punch = function punch() {
          if (this.pulsing) this.setPulse(false);
          Tween.stopAllByTarget(this.body);
          this.body.setScale(Vec3.ONE);
          tween(this.body).to(0.08, {
            scale: new Vec3(0.85, 0.85, 1)
          }).to(0.2, {
            scale: Vec3.ONE
          }, {
            easing: 'backOut'
          }).start();
        };
        return PowerUpButton;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "button", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "countLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "body", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UiTweens.ts", ['cc'], function (exports) {
  var cclegacy, UIOpacity, Tween, tween, Vec3;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      UIOpacity = module.UIOpacity;
      Tween = module.Tween;
      tween = module.tween;
      Vec3 = module.Vec3;
    }],
    execute: function () {
      exports({
        popIn: popIn,
        popupHide: popupHide,
        popupShow: popupShow,
        punch: punch
      });
      cclegacy._RF.push({}, "ef954fSl/ZBL6iGur1wBaTY", "UiTweens", undefined);

      // Kumpulan tween kecil yang dipakai ulang oleh beberapa halaman.

      // Popup muncul: latar gelap fade-in 0,08 detik, panel scale 0 -> 1,1 -> 1 (0,35 detik), seperti popup_show asli.
      function popupShow(overlay, panel) {
        var _overlay$getComponent;
        overlay.active = true;
        var fade = (_overlay$getComponent = overlay.getComponent(UIOpacity)) != null ? _overlay$getComponent : overlay.addComponent(UIOpacity);
        Tween.stopAllByTarget(fade);
        fade.opacity = 0;
        tween(fade).to(0.08, {
          opacity: 255
        }).start();
        if (!panel) return;
        Tween.stopAllByTarget(panel);
        panel.setScale(Vec3.ZERO);
        tween(panel).to(0.27, {
          scale: new Vec3(1.1, 1.1, 1)
        }, {
          easing: 'quadOut'
        }).to(0.08, {
          scale: Vec3.ONE
        }).start();
      }

      // Popup menutup: panel mengecil lalu node dinonaktifkan.
      function popupHide(overlay, panel, onDone) {
        var _overlay$getComponent2;
        if (!overlay.active) {
          onDone == null || onDone();
          return;
        }
        var fade = (_overlay$getComponent2 = overlay.getComponent(UIOpacity)) != null ? _overlay$getComponent2 : overlay.addComponent(UIOpacity);
        Tween.stopAllByTarget(fade);
        tween(fade).delay(0.12).to(0.1, {
          opacity: 0
        }).call(function () {
          overlay.active = false;
          onDone == null || onDone();
        }).start();
        if (!panel) return;
        Tween.stopAllByTarget(panel);
        tween(panel).to(0.08, {
          scale: new Vec3(1.08, 1.08, 1)
        }).to(0.14, {
          scale: Vec3.ZERO
        }, {
          easing: 'backIn'
        }).start();
      }

      // Pop sekali: scale from -> peak -> 1.
      function popIn(node, delay, peak, from) {
        if (delay === void 0) {
          delay = 0;
        }
        if (peak === void 0) {
          peak = 1.2;
        }
        if (from === void 0) {
          from = 0;
        }
        Tween.stopAllByTarget(node);
        node.setScale(new Vec3(from, from, 1));
        tween(node).delay(delay).to(0.18, {
          scale: new Vec3(peak, peak, 1)
        }, {
          easing: 'quadOut'
        }).to(0.12, {
          scale: Vec3.ONE
        }, {
          easing: 'quadIn'
        }).start();
      }

      // Hentakan kecil (dipakai saat skor bertambah).
      function punch(node, scale) {
        if (scale === void 0) {
          scale = 1.25;
        }
        Tween.stopAllByTarget(node);
        node.setScale(Vec3.ONE);
        tween(node).to(0.08, {
          scale: new Vec3(scale, scale, 1)
        }).to(0.16, {
          scale: Vec3.ONE
        }, {
          easing: 'backOut'
        }).start();
      }
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});