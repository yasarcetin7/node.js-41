import { Request, Response, NextFunction } from 'express'

const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = ['John Doe', 'Jane Doe', 'John Smith', 'Jane Smith']
    res.status(200).json(users)
  } catch (error) {
    next(error)
  }
}

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // 1. Gelen veriden name ve email'i al
    const { name, email } = req.body;

    // 2. Doğrulama (Validation): Eğer name veya email eksikse 400 hatası döndür
    if (!name || !email) {
      // return eklemek önemli, yoksa kod aşağıya doğru çalışmaya devam eder
      return res.status(400).json({ 
        error: 'Please fill in your username and email address.' 
      });
    }

    // 3. Otomatik olarak o anki tarih-saat dizesini oluştur (ISO formatında)
    const createdAt = new Date().toISOString();

    // 4. İstenen verileri birleştir ve 201 (Oluşturuldu) koduyla geri döndür
    res.status(201).json({
      name: name,
      email: email,
      createdAt: createdAt
    });

  } catch (error) {
    next(error)
  }
}

export default {
  getAll,
  createUser
}