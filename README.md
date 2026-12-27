# 回声突围

第一轮你自己冲锋，第二轮蓝色分身会重放你上一轮的走位和开火。试试让过去的自己守住一侧，你去补另一侧的空当。

## 选择试玩版本

点版本号看玩法与文件校验值，或直接下载对应设备的文件。游戏运行时无需联网。

| 版本 | 玩法 | 手机端（Android） | 电脑端（Windows x64） |
| --- | --- | --- | --- |
| [3.0](https://github.com/zieang88888/echo-breach/releases/tag/v3.0) | 极光冰港与霓虹天台 | [下载 APK](https://github.com/zieang88888/echo-breach/releases/download/v3.0/EchoBreach-Android-v3.0.apk) | [下载 EXE](https://github.com/zieang88888/echo-breach/releases/download/v3.0/EchoBreach-Windows-x64-v3.0.exe) |
| [2.0](https://github.com/zieang88888/echo-breach/releases/tag/v2.0) | 五关突围与战中商店 | [下载 APK](https://github.com/zieang88888/echo-breach/releases/download/v2.0/EchoBreach-Android-v2.0.apk) | [下载 EXE](https://github.com/zieang88888/echo-breach/releases/download/v2.0/EchoBreach-Windows-x64-v2.0.exe) |
| [1.0](https://github.com/zieang88888/echo-breach/releases/tag/v1.0) | 三轮回声 | [下载 APK](https://github.com/zieang88888/echo-breach/releases/download/v1.0/EchoBreach-Android-v1.0.apk) | [下载 EXE](https://github.com/zieang88888/echo-breach/releases/download/v1.0/EchoBreach-Windows-x64-v1.0.exe) |

## 安装与操作

- **手机端（Android）** 下载 APK，点开安装后横屏游玩。需要 Android 10 或更高版本、OpenGL ES 3.0，以及支持 WebGL 2 的系统 WebView。左侧滑动移动，右侧滑动瞄准。
- **电脑端（Windows x64）** 下载单文件 EXE，双击运行。需要 64 位 Windows 10 或 11、.NET Framework 4.6.2 或更高版本，以及 Microsoft Edge WebView2 运行时。图形环境需支持 WebGL 2。用 WASD 或方向键移动，鼠标转向，左键开火，R 换弹。

这是离线试玩版，无需注册账号。APK 使用本地测试签名，已检查安装包和签名，未做安卓真机验收。Windows 版已做隔离启动和本地读写测试。

## 存档与版本切换

同一款游戏的 Android 版共用包名和签名，一台手机一次只能装一个版本。降级可能需要先卸载，卸载会清除应用内数据。各版 Windows 程序共用本机数据目录，换版前请先退出游戏。

**换版或卸载前请备份。** 先保存需要保留的接力战报 PNG 原图。截图或压缩会丢失分身数据。战报用于接力，不能用来恢复未结束的对局。

## 代码示例

**部分源码公开**。仓库中的 `example.cjs` 取自 3.0 的视线方向与掩体相交检测，展示三个版本共用的算法。测试覆盖矮墙、前后两层掩体、目标比掩体更近等情况。 GitHub 自动生成的 Source code 压缩包只含说明和示例，不含游戏安装包或完整工程。

安装 Node.js 后，在样例所在目录执行 `node example.cjs` 即可运行测试。玩游戏无需安装 Node.js。

游戏内含 Three.js，随程序保留 MIT 许可。Windows 端内置 WebView2 组件许可与通知。
