# STUDIO UI

> yarn + node 14

## To Install

```
yarn add studio-ui
```

import whole module.
```ts
import {SuiModule} from 'studio-ui';

@NgModule({
  imports: [
    SuiModule,
    ...
  ],
  ...
})
```

import single module.
```ts
import {BtnModule} from 'studio-ui';
```

styles:
```css
@import '~studio-ui/styles/theme'
```

For util
```css
@import '~studio-ui/styles/util'
```

## Develop

### 开发组件

1. clone this repo
2. `npm run doc`
3. 在`src/sui`目录下添加组件
4. 执行`npm run build:sui`和`npm run build:doc`都需成功

### 测试

1. 对组件编写单元测试
2. `npm test`

### 开发注意事项

1. 在组件目录(src)下 不要使用barrel ，即 一个目录里面用index.ts来export。barrel会使得 angular编译器产生的metadata错误。

2. 组件 必须定义成模块。非组件 的类，helper等最好在`src/index.ts`下export，不然很可能出现aot构建错误。

3. 因为aot不是 是纯编译层面的语言限制，所以在编写时 会出现 `npm run doc`运行的应用跑得很好，而构建aot出错，而且aot出错的报错往往也不友好。建议  比较频繁地 跑aot构建而确保项目aot构建的健康程度。

## CI for Angular project

### Make base image

基础image为如下地址，由 ci/base/Dockerfile制作得到。改image包含`chrome`和`yarn`。

ci-base-后面的数字为当前环境所用nodeJS的版本，命令中的版本号仅供参考，请根据实际版本更改。

```
docker build . -f ci/base/Dockerfile -t frontend/tdc-ui/build/ci-base-10.16
docker tag frontend/tdc-ui/build/ci-base-10.16 172.16.1.99/frontend/tdc-ui/build/ci-base-10.16:latest
docker push 172.16.1.99/frontend/tdc-ui/build/ci-base-10.16:latest
```

### Make precommit image

 参照 ci/Dockerfile制作precommit image。  该image包含当前项目所有node依赖，如果项目  依赖更改，则需要重新制作并推到`172.16.1.99`私有仓库上。

```
docker build . -f ci/Dockerfile -t manager/studio-ui-10
docker tag manager/studio-ui-10 172.16.1.99/frontend/studio-ui/build/studio-ui-10:latest
docker push 172.16.1.99/frontend/studio-ui/build/studio-ui-10:latest
```

### gitlab-ci

参照 `gitlab-ci.yml`.  precommit测试分别为`build-aot`, `unit-test`。`build-aot`包含`build:sui`和`build:doc`, `build:sui`确保sui库能跑过aot build，但这不保证下游依赖能 成功build aot，`build:doc` 来保证下游依赖能成功build aot。而`unit-test`保证  sui库单元测试成功通过。

## Publish

确保`ci`的测试都能跑过

```
npm version major/minor/patch
npm run build:sui
npm run publish:sui
```

## 产品效果图

![image](./images/btn.png)
![image](./images/btn-dark.png)
![image](./images/cascade.png)
![image](./images/form.png)
![image](./images/icon.png)
![image](./images/message.png)
![image](./images/sidenav.png)
![image](./images/table.png)
![image](./images/tooltip.png)