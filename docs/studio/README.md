# Chasen’s Studio

直接用浏览器打开 `index.html`，或者从仓库根目录运行 `python3 -m http.server 8000` 后访问 `/docs/studio/`。页面不需要构建。电脑、书架、角色对应的内容来自 HTML 模板，场景和镜头在 `studio.js` 中绘制，`chasen.js` 管理角色建模和姿态，`interactions.js` 管理动作和音乐。房间海报与页脚都通往 `../orbit/`。

`figure.png` 是以原站头像为参考生成的透明手办图，打开个人介绍时才加载。点击图片可查看原图。房间里的角色由 `chasen.js` 实时绘制，保留转头、挥手和音乐互动。

## 验证

从仓库根目录运行 `node --test tests/studio.test.cjs` 检查链接和内容。浏览器中还可以逐项检查以下交互。

- 从首页的两种模式进入工作室，分别用房间物件、编号和菜单打开内容，按 Escape 返回。
- 在手机上从编号开始横向拖动，确认房间旋转且不打开弹窗。点击复位视角后再轻点编号。
- 默认视角与角色近景都应正面平视。移动鼠标让 Chasen 转头，靠近角色时她会挥手。点击沙发上的猫或「摸摸猫」可触发小跳与爱心。
- 点击书架上的音响或「播放音乐」，检查角色是否随音乐点头、晃脚，头部保持直立。切走标签页后音乐应停止，返回时不会自动播放。
- 点台灯切换日落和夜景。检查咖啡热气和窗外流星。点墙上的海报进入项目轨道，试用图标、拖动、左右键与底部列表切换项目，再从轨道导航返回。
- 禁用 WebGL 后刷新，确认 `room.webp` 和菜单可用。启用减少动态效果后，镜头直接切换，角色与场景停止持续动画，音乐仍需点击才会播放。

## 本地依赖

字体使用 Archivo Latin 变量字重，来源为 `@fontsource-variable/archivo@5.3.1` 的 `files/archivo-latin-wght-normal.woff2`。字体和 Three.js 的许可证在本目录。

如需重新生成 `three.min.js`，在此目录执行以下命令。临时目录里只安装构建需要的依赖。

```sh
build_dir=$(mktemp -d)
npm install --prefix "$build_dir" three@0.180.0 esbuild@0.28.2
cat > "$build_dir/vendor.js" <<'JS'
export {PointLight,Scene,Group,Mesh,BoxGeometry,SphereGeometry,CylinderGeometry,TorusGeometry,Vector3,OrthographicCamera,WebGLRenderer,MeshStandardMaterial,MeshBasicMaterial,CanvasTexture,SRGBColorSpace,DirectionalLight, HemisphereLight,PCFSoftShadowMap,Raycaster,Vector2, PlaneGeometry} from "three";
export {RoundedBoxGeometry} from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
JS
"$build_dir/node_modules/.bin/esbuild" "$build_dir/vendor.js" --bundle --minify --global-name=THREE | sed 's/[[:blank:]]*$//' > three.min.js
```
