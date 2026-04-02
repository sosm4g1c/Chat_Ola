import { z } from 'zod';

export const userSchema = z.object({
    username: z.string().min(2).max(100).nonempty('Tên không được để trống'),
    email_user: z
        .string()
        .email('Email không hợp lệ')
        .nonempty('Email không được để trống'),
    password: z
        .string()
        .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
        .nonempty('Mật khẩu không được để trống')
});

export const signInSchema = z.object({
    username: z.string().min(2).max(100).nonempty('Tên không được để trống'),
    password: z
        .string()
        .min(6, 'Mật khẩu phải có ít nhất 6 ký tự')
        .nonempty('Mật khẩu không được để trống')
});
