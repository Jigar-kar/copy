import { User } from '../models/User.js';
import { signToken } from '../utils/jwt.js';

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already in use' });

  const user = await User.create({ name, email, password });
  const token = signToken({ id: user._id, role: user.role });
  return res.status(201).json({ user: { id: user._id, name: user.name, email: user.email }, token });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const token = signToken({ id: user._id, role: user.role });
  return res.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role }, token });
};

export const me = async (req, res) => res.json(req.user);
