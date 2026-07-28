import { Request, Response, NextFunction } from 'express'

const createUserV2 = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Gelen veriden name, surname ve email'i al
    const { name, surname, email } = req.body;

    // 2. Doğrulama (Validation): Üçünden biri bile eksikse 400 hatası döndür
    if (!name || !surname || !email) {
      return res.status(400).json({ 
        error: 'İsim (name), soyisim (surname) ve e-posta (email) alanları zorunludur!' 
      });
    }

    // 3. Otomatik tarih oluştur
    const createdAt = new Date().toISOString();

    // 4. İstenen tüm verileri 201 koduyla birleştirip döndür
    res.status(201).json({
      name: name,
      surname: surname,
      email: email,
      createdAt: createdAt
    });

  } catch (error) {
    next(error)
  }
}

export default {
  createUserV2
}