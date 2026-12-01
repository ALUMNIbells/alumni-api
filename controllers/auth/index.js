import Student, { STUDENT_TYPES } from "../../models/Student.js";
import Transaction from "../../models/Transaction.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { Resend } from 'resend';
import { getEnv, listEnv } from "swiftenv";
import Admin from "../../models/Admin.js";
import { emailVerificationTemplate, passwordResetTemplate } from "../../utils/emailTemplates.js";
import logEvent from "../../utils/logger.js";

const {RESEND_API_KEY} = listEnv();
const resend = new Resend(RESEND_API_KEY); 

export const SignUp = async (req, res, next) => {
    const studentType = STUDENT_TYPES.find((type) => type.toLowerCase() === String(req.body.studentType || "").trim().toLowerCase());
    if (!studentType) return res.status(400).json({ message: `studentType is required and must be one of: ${STUDENT_TYPES.join(", ")}` });
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(req.body.password, salt);
    const user = await Student.findOne({email: req.body.email}); 
    if (user) {
        return res.status(400).json({message: 'User already exists'}); 
    }
    const transaction = await Transaction.findOne({
        email: req.body.email, 
        type: { $in: 
            ['ALUMNI CLEARANCE DUES',
             'ALUMNI CLEARANCE DUES - MSC', 
             'ALUMNI CLEARANCE DUES - PGD', 
             'ALUMNI CLEARANCE DUES - PHD',
             'ALUMNI CLEARANCE DUES - MBA',
             'ALUMNI CLEARANCE DUES - M. ENG', 
             'ALUMNI CLEARANCE DUES - M. PHIL',   
             'ALUMNI DONATION'] },
        status: 'completed'
    });
    if(!transaction){
        return res.status(400).json({message: 'No payment record found for this email. Please complete your payment before signing up.'});
    }
    let token, tokenExpiry;
    //generate verification token and send email (omitted for brevity)
    token = Math.floor(100000 + Math.random() * 900000).toString();
    tokenExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now

    const newUser = new Student({
        matricNo: transaction.matricNo,
        fullName: transaction.fullName,
        email: transaction.email,
        phone: transaction.phone,
        college: transaction.college,
        course: transaction.course,
        studentType,
        password: hash,
        token,
        tokenExpiry
    });
    await newUser.save();


    const { data, error } = await resend.emails.send({
        from: 'Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>',
        to: req.body.email,
        subject: 'Verify your email address',
        html: emailVerificationTemplate(transaction.fullName, token),
    });

    if (error) {
        return console.error({ error });
    }

    console.log({ data });

    return res.status(200).json({message: 'User created successfully'});
}

export const SignIn = async (req, res, next) => {
    const user = await Student.findOne({email: req.body.email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    if(!user.verified) {
        return res.status(401).json({message: 'Email not verified'});
    }
    const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
    if (!isPasswordCorrect) {
        await logEvent('AUTH_FAILURE', {user: req.body.email, ip: req.ip, action: 'Student:Login Attempt', details: 'Invalid password'});
        return res.status(400).json({message: 'Invalid password'});
    }
    const token = jwt.sign({id: user._id, email: user.email, fullName: user.fullName, role: 'student'}, process.env.JWT_SECRET, {expiresIn: '1d'});
    await logEvent('AUTH_SUCCESS', {user: req.body.email, ip: req.ip, action: 'Student:Login Attempt', details: 'Successful login'});
    return res.status(200).json({token, user: {
        id: user._id, 
        fullName: user.fullName, 
        email: user.email,
        phone: user.phone,
        college: user.college,
        matricNo: user.matricNo,
        course: user.course,
        studentType: user.studentType,
        mustResetPassword: user.mustResetPassword
    }});
}

export const VerifyEmail = async (req, res, next) => {
    const { email, token } = req.body;
    const user = await Student.findOne({email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    if (user.verified) {
        return res.status(400).json({message: 'Email already verified'});
    }
    if (user.token !== token) {
        return res.status(400).json({message: 'Invalid token'});
    }
    if (user.tokenExpiry < Date.now()) {
        return res.status(400).json({message: 'Token expired'});
    }
    user.verified = true;
    user.token = null;
    user.tokenExpiry = null;
    await user.save();
    return res.status(200).json({message: 'Email verified successfully'});
}

export const ResendVerificationToken = async (req, res, next) => {
    try {
        const { email } = req.body;
        const user = await Student.findOne({email});
        if (!user) {
            return res.status(404).json({message: 'User not found'});
        }
        if (user.verified) {
            return res.status(400).json({message: 'Email already verified'});
        }
        const token = Math.floor(100000 + Math.random() * 900000).toString();
        const tokenExpiry = Date.now() + 5 * 60 * 1000; // 30 minutes from now
        user.token = token;
        user.tokenExpiry = tokenExpiry;
        await user.save();

        const { data, error } = await resend.emails.send({
            from: 'Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>',
            to: email,
            subject: 'Verify your email address',
            html: emailVerificationTemplate(user.fullName, token),
        });

        if (error) {
            return console.error({ error });
        }

        console.log({ data });

        return res.status(200).json({message: 'Verification token resent successfully'});
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: 'Internal server error'});
    }
    
}

export const AddAdmin = async (req, res, next) => {
    if(req.user.role !== 'super-admin'){
        return res.status(403).json({message: 'You are not authorized to perform this action'});
    }
    if(!req.body.email || !req.body.password || !req.body.fullName){
        return res.status(400).json({message: 'Missing required fields.'});
    }
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(req.body.password, salt);
    const user = await Admin.findOne({email: req.body.email}); 
    if (user) {
        return res.status(400).json({message: 'User already exists'});
    }
    
    const newUser = new Admin({
       ...req.body,
        password: hash,
    });
    await newUser.save();

    return res.status(200).json({message: 'User created successfully'});

}

export const AdminSignIn = async (req, res, next) => {
    const user = await Admin.findOne({email: req.body.email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    const isPasswordCorrect = bcrypt.compareSync(req.body.password, user.password);
    if (!isPasswordCorrect) {
        await logEvent('AUTH_FAILURE', {user: req.body.email, ip: req.ip, action: 'Admin:Login Attempt', details: 'Invalid password'});
        return res.status(400).json({message: 'Invalid password'});
    }
    const token = jwt.sign({id: user._id, email: user.email, fullName: user.fullName, role: user.role}, process.env.JWT_SECRET);
    await logEvent('AUTH_SUCCESS', {user: req.body.email, ip: req.ip, action: 'Admin:Login Attempt', details: 'Successful login'});
    return res.status(200).json({
        token, 
        user: {
            id: user._id,
            fullName: user.fullName, 
            email: user.email, 
            role: user.role
    }});
}

export const DeleteAdmin = async (req, res, next) => {
    if(req.user.role !== 'super-admin'){
        return res.status(403).json({message: 'You are not authorized to perform this action'});
    }
    const { adminId } = req.params;
    const user = await Admin.findById(adminId);
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    await logEvent('ADMIN_REMOVAL_REQUEST', {user: req.user.id, ip: req.ip, action: 'DELETED AN ADMIN', details: `${req.user.fullName} tried to delete admin ${adminId}`});
    await user.remove();
    return res.status(200).json({message: 'User deleted successfully'});
}

export const GetAllAdmins = async (req, res, next) => {
    if(req.user.role !== 'super-admin'){
        return res.status(403).json({message: 'You are not authorized to perform this action'});
    }
    const admins = await Admin.find().select('-password');
    return res.status(200).json(admins);
}

export const AdminPasswordResetSend = async (req, res, next) => {
    const { email } = req.body;
    const user = await Admin.findOne({email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    //generate reset token and send email (omitted for brevity)
    const token = Math.floor(100000 + Math.random() * 900000).toString();
    const tokenExpiry = Date.now() + 5 * 60 * 1000; // 15 minutes from now
    user.resetToken = token;
    user.resetTokenExpiry = tokenExpiry;
    await user.save();

    const { data, error } = await resend.emails.send({
        from: 'Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>',
        to: email,
        subject: 'Reset your password',
        html: passwordResetTemplate(token),
    });

    if (error) {
        return console.error({ error });
    }

    console.log({ data });

    return res.status(200).json({message: 'Password reset token sent successfully'});
}

export const AdminPasswordResetVerify = async (req, res, next) => {
    const { email, token, newPassword } = req.body;
    const user = await Admin.findOne({email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    if (user.resetToken !== token) {
        return res.status(400).json({message: 'Invalid token'});
    }
    if (user.resetTokenExpiry < Date.now()) {
        return res.status(400).json({message: 'Token expired'});
    }
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(newPassword, salt);
    user.password = hash;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();
    return res.status(200).json({message: 'Password reset successfully'});
}

export const studentPasswordResetSend = async (req, res, next) => {
    const { email } = req.body;
    const user = await Student.findOne({email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    //generate reset token and send email (omitted for brevity)
    const token = Math.floor(100000 + Math.random() * 900000).toString();
    const tokenExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now
    user.resetToken = token;
    user.resetTokenExpiry = tokenExpiry;
    await user.save();

    const { data, error } = await resend.emails.send({
        from: 'Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>',
        to: email,
        subject: 'Reset your password',        
        html: passwordResetTemplate(token),        
    });

    if (error) {
        return console.error({ error });
    }

    console.log({ data });

    return res.status(200).json({message: 'Password reset token sent successfully'});
}

export const studentPasswordResetVerify = async (req, res, next) => {
    const { email, token, newPassword } = req.body;
    const user = await Student.findOne({email});
    if (!user) {
        return res.status(404).json({message: 'User not found'});
    }
    if (user.resetToken !== token) {
        return res.status(400).json({message: 'Invalid token'});
    }
    if (user.resetTokenExpiry < Date.now()) {
        return res.status(400).json({message: 'Token expired'});
    }
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(newPassword, salt);
    user.password = hash;
    user.mustResetPassword = false;
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();
    return res.status(200).json({message: 'Password reset successfully'});
}

    

