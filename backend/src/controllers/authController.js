import bcrypt from 'bcrypt';
import crypto from 'crypto';
import supabase from '../libs/db.js';
import jwt from 'jsonwebtoken';
import { userSchema, signInSchema } from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

const ACCESS_TOKEN_EXPIRES_IN = '15m';
const REFRESH_TOKEN_EXPIRES_IN = 14 * 24 * 60 * 60 * 1000; // 14 ngày

export const signUp = async (req, res) => {
    const validatedData = userSchema.safeParse(req.body);
    if (!validatedData.success) {
        res.status(500).json({ message: 'Lỗi máy chủ' });
    } else {
        const { username, email_user, password } = validatedData.data;
        // Kiem tra xem nguoi dung da ton tai chua
        const { data: existingUser } = await supabase
            .from('users')
            .select('id')
            .or(`username.eq.${username},email_user.eq.${email_user}`)
            .maybeSingle();

        if (existingUser) {
            return res.status(400).json({
                message: 'Username đã tồn tại'
            });
        }
        // Hash mat khau

        const hashedPassword = await bcrypt.hash(password, 10);

        // tao user moi trong db

        await supabase.from('users').insert([
            {
                username,
                email_user,
                password: hashedPassword
            }
        ]);
        //return
        return res.status(201).json({ message: 'Đăng ký thành công' });
    }
};

export const signIn = async (req, res) => {
    try {
        //lay gia tri tu input
        const validatedData = signInSchema.safeParse(req.body);
        if (!validatedData.success) {
            res.status(500).json({ message: 'Lỗi máy chủ' });
        } else {
            const { username, password } = validatedData.data;
            //tim username trong db
            const { data: user } = await supabase
                .from('users')
                .select('*')
                .eq('username', username)
                .maybeSingle();

            if (!user) {
                return res
                    .status(400)
                    .json({ message: 'Tên đăng nhập không tồn tại' });
            }
            // so sanh mat khau nguoi dung nhap vs mat khau da duoc hash trong db
            const isPasswordValid = await bcrypt.compare(
                password,
                user.password
            );
            if (!isPasswordValid) {
                return res
                    .status(400)
                    .json({ message: 'Mật khẩu không chính xác' });
            }
            // tao acces token voi JWT
            const accessToken = jwt.sign(
                {
                    userId: user.id
                },
                process.env.ACCESS_TOKEN_SECRET,
                {
                    expiresIn: ACCESS_TOKEN_EXPIRES_IN
                }
            );
            // tao refresh token
            const refreshToken = crypto.randomBytes(64).toString('hex');

            // tao session moi de luu refresh token
            await supabase.from('refreshtoken').insert([
                {
                    userId: user.id,
                    refreshToken,
                    expiresAt: new Date(Date.now() + REFRESH_TOKEN_EXPIRES_IN)
                }
            ]);

            // tra refresh token ve cho client thong qua cookie 
            res.cookie('refreshToken', refreshToken, {
                httpOnly: true,
                secure: true,
                sameSite: 'none',
                maxAge: REFRESH_TOKEN_EXPIRES_IN
            });

            // return access token cho client
            return res.status(200).json({
                message: `User ${user.username} đăng nhập thành công`,
                accessToken
            });
        }
    } catch (error) {
        console.error('Lỗi đăng nhập:', error);
        return res.status(500).json({ message: 'Lỗi máy chủ' });
    }
};

export const signOut = async (req, res) => {
    try {

    } catch (error) {
        console.error('Lỗi đăng xuất:', error);
        return res.status(500).json({ message: 'Lỗi máy chủ' });
    } 
};
