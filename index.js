const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Leer los cupones del archivo JSON
const couponsData = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'coupons_10.json'), 'utf-8')
);

// Endpoint principal
app.get('/coupons', (req, res) => {
  const { date, userId } = req.query;

  // Si el userId es el específico, devolver solo 2 cupones activos
  if (userId === '0f5b936a-f61e-4f65-bfde-5e91e3e7d436') {
    // Filtrar cupones activos
    const activeCoupons = couponsData.filter(coupon => coupon.active === true);
    
    // Si hay una fecha, filtrar por fecha
    let filteredCoupons = activeCoupons;
    if (date) {
      filteredCoupons = activeCoupons.filter(coupon => {
        const couponStartDate = new Date(coupon.startDate);
        const couponEndDate = new Date(coupon.endDate);
        const queryDate = new Date(date);
        
        return queryDate >= couponStartDate && queryDate <= couponEndDate;
      });
    }
    
    // Devolver solo los primeros 2 cupones
    return res.json(filteredCoupons.slice(0, 2));
  }

  // Para otros usuarios, devolver todos los cupones activos
  let result = couponsData.filter(coupon => coupon.active === true);
  
  // Filtrar por fecha si se proporciona
  if (date) {
    result = result.filter(coupon => {
      const couponStartDate = new Date(coupon.startDate);
      const couponEndDate = new Date(coupon.endDate);
      const queryDate = new Date(date);
      
      return queryDate >= couponStartDate && queryDate <= couponEndDate;
    });
  }

  res.json(result);
});

// Endpoint de health check para Render
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de Cupones funcionando correctamente',
    endpoints: {
      coupons: '/coupons?date=YYYY-MM-DD&userId=USER_ID'
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});
