<template>
  <div class="system-container">
    <h1>菜单管理</h1>
    <el-card shadow="hover">
      <template #header>
        <div class="card-header">
          <span>菜单列表</span>
          <el-button type="primary">添加菜单</el-button>
        </div>
      </template>
      <el-tree
        :data="menuTree"
        :props="menuProps"
        :default-expand-all="true"
        node-key="id"
      >
        <template #default="{ node, data }">
          <span class="custom-tree-node">
            <span>
              <el-icon><component :is="data.icon || 'el-icon-document'" /></el-icon>
              {{ node.label }}
            </span>
            <span class="node-actions">
              <el-button type="primary" size="small" style="margin-right: 10px">编辑</el-button>
              <el-button type="danger" size="small">删除</el-button>
            </span>
          </span>
        </template>
      </el-tree>
    </el-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const menuProps = {
  label: 'title',
  children: 'children'
}

const menuTree = ref([
  {
    id: 1,
    title: '仪表盘',
    path: '/dashboard',
    icon: 'el-icon-s-home',
    children: []
  },
  {
    id: 2,
    title: '系统管理',
    path: '/system',
    icon: 'el-icon-setting',
    children: [
      {
        id: 3,
        title: '用户管理',
        path: '/system/user',
        icon: 'el-icon-user',
        children: []
      },
      {
        id: 4,
        title: '角色管理',
        path: '/system/role',
        icon: 'el-icon-s-custom',
        children: []
      },
      {
        id: 5,
        title: '菜单管理',
        path: '/system/menu',
        icon: 'el-icon-menu',
        children: []
      }
    ]
  }
])
</script>

<style scoped>
.system-container {
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.custom-tree-node {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.node-actions {
  display: none;
}

.custom-tree-node:hover .node-actions {
  display: inline-block;
}
</style>
