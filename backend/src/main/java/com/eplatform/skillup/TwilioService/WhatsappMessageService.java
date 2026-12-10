package com.eplatform.skillup.TwilioService;

import com.twilio.Twilio;
import com.twilio.rest.api.v2010.account.Message;
import com.twilio.type.PhoneNumber;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class WhatsappMessageService {

    private final String accountSid;
    private final String authToken;
    private final String whatsappFrom;

    public WhatsappMessageService(
            @Value("${twilio.account-sid}") String accountSid,
            @Value("${twilio.auth-token}") String authToken,
            @Value("${twilio.whatsapp-from}") String whatsappFrom
    ) {
        this.accountSid = accountSid;
        this.authToken = authToken;
        this.whatsappFrom = whatsappFrom;
    }

    public String sendWhatsappMsg(String phoneNumber,String msg) {

        Twilio.init(accountSid, authToken);

        String messageBody = msg;

        Message message = Message.creator(
                new PhoneNumber("whatsapp:" + phoneNumber),
                new PhoneNumber(whatsappFrom),
                messageBody
        ).create();

        System.out.println("WhatsApp message SID: " + message.getSid());

        return message.getSid();
    }
}