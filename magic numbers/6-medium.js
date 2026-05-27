export function calculateShippingCost(weight, distance) {
  const baseFee = 10;
  const weightRate = 2.5;
  const distanceRate = 0.05;

  const weightCost = weight * weightRate;
  const distanceCost = distance * distanceRate;

  return baseFee + weightCost + distanceCost;
}

export function applyWeightSurcharge(cost, weight) {
  const weightSurcharge = 1.25;
  const mediumWeightSurcharge = 1.15;
  const mediumWeightThreshold = 30;
  const heavyWeightThreshold = 50;

  if (weight > heavyWeightThreshold) {
    return cost * weightSurcharge;
  }
  if (weight > mediumWeightThreshold) {
    return cost * mediumWeightSurcharge;
  }
  return cost;
}

export function applyDistanceSurcharge(cost, distance) {
  const distanceSurcharge = 1.3;
  const mediumDistanceSurcharge = 1.15;
  const mediumDistanceThreshold = 500;
  const longDistanceThreshold = 1000;

  if (distance > longDistanceThreshold) {
    return cost * distanceSurcharge;
  }
  if (distance > mediumDistanceThreshold) {
    return cost * mediumDistanceSurcharge;
  }
  return cost;
}

export function calculateDeliveryTime(distance) {
  const speed = 80;
  const hoursinDay = 24;
  const hours = distance / speed;
  const days = Math.ceil(hours / hoursinDay);
  return days;
}

export function isExpressDelivery(distance) {
  const expressDistanceThreshold = 200;
  return distance <= expressDistanceThreshold;
}
