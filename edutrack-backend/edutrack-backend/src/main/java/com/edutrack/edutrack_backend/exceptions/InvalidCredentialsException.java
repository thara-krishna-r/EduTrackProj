package com.edutrack.edutrack_backend.exceptions;

/**
 * Custom exception thrown when user login credentials are invalid.
 *
 * This exception can be used in service and controller layers to
 * indicate authentication failures such as:
 * - User not found
 * - Incorrect password
 */
public class InvalidCredentialsException extends Exception {

    /**
     * Constructs a new InvalidCredentialsException with the specified detail message.
     *
     * @param message - the detail message explaining why the exception occurred
     */
    public InvalidCredentialsException(String message) {
        super(message);
    }
}
