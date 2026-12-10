package com.eplatform.skillup.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
public class PaymentOrderResponse {
    private String keyId;
    private String orderId;
    private long amount;
    private String currency;
    private String courseTitle;
}
