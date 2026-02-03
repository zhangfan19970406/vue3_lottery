<template>
    <div class="lottery-3d-wrap">
        <div id="container"></div>
    </div>
</template>

<style lang="scss" scoped>
.lottery-3d-wrap {
    height: 100%;
    width: 100%;
}
#container {
    height: 100%;
    width: 100%;
}
</style>

<script>
// https://threejs.org/examples/css3d_periodictable.html
import "./origin-main.css";
import "./origin-periodictable.css";
import "./lottery-custom.css";
import { init, animate, transform } from "./3d.js";

export default {
    name: "Lottery3D",

    mounted() {
        // 初始化 three.js 场景
        init();
        animate();

        // 变换动画
        transform("table", 1000).then(() => {
            // 通过事件总线通知初始化完成
            this.$bus && this.$bus.$emit("lottery-3d-init");
        });
    },
};
</script>
