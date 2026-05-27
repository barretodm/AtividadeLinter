const discountIFOOD10 = 0.1;
const discountPRIMEIRACOMPRA = 0.15;
const freeDeliveryThreshold = 50;
const defaultDistance = 5;
const serviceFeeRate = 0.05;
const maxDistanceShort = 2;
const maxDistanceMedium = 5;
const maxDistanceLong = 10;
const feeShortDistance = 5;
const feeMediumDistance = 8;
const feeLongDistance = 12;
const feeMaxDistance = 15;

function isValidOrder(order) {
  if (!order.restaurantId) {
    console.log('Erro: Restaurante não identificado');
    return false;
  }
  if (!order.customerId) {
    console.log('Erro: Cliente não identificado');
    return false;
  }
  if (!order.items || order.items.length === 0) {
    console.log('Erro: Pedido sem itens');
    return false;
  }
  if (!order.deliveryAddress) {
    console.log('Erro: Endereço de entrega não fornecido');
    return false;
  }
  return true;
}

function calculateSubtotal(items) {
  return items.reduce(
    (subtotal, item) => subtotal + item.price * item.quantity,
    0,
  );
}

function calculateDiscount(couponCode, subtotal) {
  let discount = 0;
  if (couponCode === 'IFOOD10') {
    discount = subtotal * discountIFOOD10;
    console.log('Cupom IFOOD10 aplicado: 10% de desconto');
  } else if (couponCode === 'PRIMEIRACOMPRA') {
    discount = subtotal * discountPRIMEIRACOMPRA;
    console.log('Cupom PRIMEIRACOMPRA aplicado: 15% de desconto');
  }
  return discount;
}

function calculateDeliveryFee(distance, subtotal) {
  if (subtotal > freeDeliveryThreshold) {
    console.log('Entrega grátis para pedidos acima de R$ 50');
    return 0;
  }

  const calculationDistance = distance || defaultDistance;
  let deliveryFee = 0;

  if (calculationDistance <= maxDistanceShort) {
    deliveryFee = feeShortDistance;
  } else if (calculationDistance <= maxDistanceMedium) {
    deliveryFee = feeMediumDistance;
  } else if (calculationDistance <= maxDistanceLong) {
    deliveryFee = feeLongDistance;
  } else {
    deliveryFee = feeMaxDistance;
  }

  return deliveryFee;
}

function calculateServiceFee(subtotal) {
  return subtotal * serviceFeeRate;
}

function updateInventory(items) {
  items.forEach(() => {
    // Atualizar estoque do item sem usar sintaxe restrita.
  });
}

function generateOrderRecord(
  order,
  subtotal,
  discount,
  deliveryFee,
  serviceFee,
  total,
) {
  return {
    id: `IFOOD-${Date.now()}`,
    restaurantId: order.restaurantId,
    customerId: order.customerId,
    items: order.items,
    subtotal,
    discount,
    deliveryFee,
    serviceFee,
    total,
    status: 'confirmed',
    createdAt: new Date(),
  };
}

function notifyRestaurant(order) {
  console.log(`Notificação enviada ao restaurante ${order.restaurantId}`);
  console.log('Restaurante recebeu novo pedido');
}

function notifyCustomer(order) {
  console.log(`Email de confirmação enviado para ${order.customerEmail}`);
  console.log(`SMS enviado para ${order.customerPhone}`);
}

function deliveryQueue() {
  console.log('Pedido adicionado à fila de entrega');
  console.log('Entregador será atribuído em breve');
}

function updateRecommendation(customerId) {
  console.log(`Histórico de compras do cliente ${customerId} atualizado`);
  console.log('Dados do pedido enviados para sistema de recomendações');
}

// --- Função Principal ---

function processiFoodOrder(order) {
  if (!isValidOrder(order)) {
    return null;
  }

  const subtotal = calculateSubtotal(order.items);
  const discount = calculateDiscount(order.couponCode, subtotal);
  const deliveryFee = calculateDeliveryFee(
    order.deliveryAddress.distance,
    subtotal,
  );
  const serviceFee = calculateServiceFee(subtotal);

  const total = subtotal - discount + deliveryFee + serviceFee;

  updateInventory(order.items);

  const orderRecord = generateOrderRecord(
    order,
    subtotal,
    discount,
    deliveryFee,
    serviceFee,
    total,
  );
  console.log('Pedido registrado no banco de dados:', orderRecord.id);

  notifyRestaurant(order);
  notifyCustomer(order);
  deliveryQueue();
  updateRecommendation(order.customerId);

  console.log(`Pedido ${orderRecord.id} processado com sucesso`);
  console.log(`Total: R$ ${total.toFixed(2)}`);

  return orderRecord;
}

// --- Dados de Teste e Execução ---

const iFoodOrder = {
  restaurantId: 'rest-123',
  customerId: 'cust-456',
  customerEmail: 'cliente@example.com',
  customerPhone: '11999999999',
  couponCode: 'IFOOD10',
  items: [
    {
      id: 'item-1',
      name: 'Hambúrguer',
      price: 25,
      quantity: 2,
    },
    {
      id: 'item-2',
      name: 'Refrigerante',
      price: 8,
      quantity: 2,
    },
    {
      id: 'item-3',
      name: 'Batata Frita',
      price: 12,
      quantity: 1,
    },
  ],
  deliveryAddress: {
    street: 'Rua das Flores',
    number: '123',
    city: 'São Paulo',
    distance: 4,
  },
};

console.log('=== PROCESSANDO PEDIDO DO IFOOD ===\n');
const result = processiFoodOrder(iFoodOrder);
console.log('\n=== RESULTADO ===');
console.log(result);
