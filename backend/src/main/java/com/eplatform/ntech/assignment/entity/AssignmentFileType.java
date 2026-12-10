package com.eplatform.ntech.assignment.entity;

public enum AssignmentFileType {
    PDF("application/pdf"),
    DOC("application/msword"),
    DOCX("application/vnd.openxmlformats-officedocument.wordprocessingml.document");

    private final String contentType;
    AssignmentFileType(String contentType){
        this.contentType=contentType;
    }
    public String getContentType(){
        return contentType;
    }

}
