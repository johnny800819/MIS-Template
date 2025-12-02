import request from '@/utils/request'
import type { User, LoginForm } from '@/models/user'

// 模擬使用者資料
const mockUsers: User[] = [
    {
        id: 1,
        username: 'admin',
        email: 'admin@example.com',
        role: 'admin',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        status: 'active',
        createdAt: '2024-01-01',
    },
    {
        id: 2,
        username: 'user',
        email: 'user@example.com',
        role: 'user',
        avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        status: 'active',
        createdAt: '2024-01-02',
    },
]

// 模擬延遲
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const userApi = {
    // 登入
    async login(data: LoginForm) {
        await delay(500)
        const user = mockUsers.find((u) => u.username === data.username)

        if (user) {
            if (data.password === '123456') { // 模擬密碼驗證
                if (user.status !== 'active') {
                    return Promise.reject({ message: '帳號已被停用，請聯繫管理員' })
                }
                return {
                    code: 200,
                    data: {
                        token: 'mock-token-' + Date.now(),
                        user,
                    },
                    message: '登入成功',
                }
            } else {
                return Promise.reject({ message: '密碼錯誤 (預設: 123456)' })
            }
        } else {
            return Promise.reject({ message: '帳號不存在' })
        }
    },

    // 獲取使用者列表
    async getUserList(params: { page: number; pageSize: number; keyword?: string }) {
        await delay(500)
        let list = [...mockUsers]

        if (params.keyword) {
            const lowerKeyword = params.keyword.toLowerCase()
            list = list.filter(
                (u) =>
                    u.username.toLowerCase().includes(lowerKeyword) ||
                    u.email.toLowerCase().includes(lowerKeyword)
            )
        }

        const total = list.length
        const start = (params.page - 1) * params.pageSize
        const end = start + params.pageSize
        const data = list.slice(start, end)

        return {
            code: 200,
            data: {
                list,
                total,
            },
            message: '獲取成功',
        }
    },

    // 新增使用者
    async createUser(data: Partial<User>) {
        await delay(500)
        const newUser: User = {
            id: mockUsers.length + 1,
            username: data.username || '',
            email: data.email || '',
            role: data.role || 'user',
            status: 'active',
            createdAt: new Date().toISOString().split('T')[0],
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
        }
        mockUsers.push(newUser)
        return {
            code: 200,
            data: newUser,
            message: '新增成功',
        }
    },

    // 更新使用者
    async updateUser(id: number, data: Partial<User>) {
        await delay(500)
        const index = mockUsers.findIndex((u) => u.id === id)
        if (index !== -1) {
            mockUsers[index] = {
                ...mockUsers[index],
                ...data,
                updatedAt: new Date().toISOString().split('T')[0] // 自動更新時間
            }
            return {
                code: 200,
                data: mockUsers[index],
                message: '更新成功',
            }
        }
        return Promise.reject({ message: '使用者不存在' })
    },

    // 刪除使用者
    async deleteUser(id: number) {
        await delay(500)
        const index = mockUsers.findIndex((u) => u.id === id)
        if (index !== -1) {
            mockUsers.splice(index, 1)
            return {
                code: 200,
                message: '刪除成功',
            }
        }
        return Promise.reject({ message: '使用者不存在' })
    },

    // 修改密碼
    async changePassword(id: number, password: string) {
        await delay(500)
        const index = mockUsers.findIndex((u) => u.id === id)
        if (index !== -1) {
            // 在真實情境中,這裡應該只更新密碼欄位
            // 但因為我們的 User 模型沒有 password 欄位 (為了安全),所以這裡只是模擬成功
            return {
                code: 200,
                message: '密碼修改成功',
            }
        }
        return Promise.reject({ message: '使用者不存在' })
    },

    // 更新狀態
    async updateStatus(id: number, status: string) {
        await delay(500)
        const index = mockUsers.findIndex((u) => u.id === id)
        if (index !== -1) {
            mockUsers[index].status = status
            return {
                code: 200,
                data: mockUsers[index],
                message: '狀態更新成功',
            }
        }
        return Promise.reject({ message: '使用者不存在' })
    },
}
