package com.training.food.foodapp.aspect;

import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.springframework.stereotype.Component;

import java.util.Arrays;

/**
 * AOP Aspect for logging all service and controller methods
 * This provides centralized logging without cluttering business logic
 */
@Aspect
@Component
@Slf4j
public class LoggingAspect {

    /**
     * Pointcut for all methods in service package
     */
    @Pointcut("execution(* com.training.food.foodapp.service..*(..))")
    public void serviceMethods() {}

    /**
     * Pointcut for all methods in controller package
     */
    @Pointcut("execution(* com.training.food.foodapp.controller..*(..))")
    public void controllerMethods() {}

    /**
     * Around advice for service methods - logs before and after execution with timing
     */
    @Around("serviceMethods()")
    public Object logAroundService(ProceedingJoinPoint joinPoint) throws Throwable {
        String className = joinPoint.getSignature().getDeclaringTypeName();
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();

        log.info("→ SERVICE CALL: {}.{}() with args: {}",
                className.substring(className.lastIndexOf('.') + 1),
                methodName,
                Arrays.toString(args));

        long startTime = System.currentTimeMillis();
        Object result;

        try {
            result = joinPoint.proceed();
            long timeTaken = System.currentTimeMillis() - startTime;
            log.info("← SERVICE SUCCESS: {}.{}() returned in {}ms",
                    className.substring(className.lastIndexOf('.') + 1),
                    methodName,
                    timeTaken);
            return result;
        } catch (Exception e) {
            long timeTaken = System.currentTimeMillis() - startTime;
            log.error("✗ SERVICE ERROR: {}.{}() failed after {}ms with exception: {}",
                    className.substring(className.lastIndexOf('.') + 1),
                    methodName,
                    timeTaken,
                    e.getMessage());
            throw e;
        }
    }

    /**
     * Around advice for controller methods - logs HTTP requests
     */
    @Around("controllerMethods()")
    public Object logAroundController(ProceedingJoinPoint joinPoint) throws Throwable {
        String className = joinPoint.getSignature().getDeclaringTypeName();
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();

        log.info("→ HTTP REQUEST: {}.{}() with args: {}",
                className.substring(className.lastIndexOf('.') + 1),
                methodName,
                Arrays.toString(args));

        long startTime = System.currentTimeMillis();
        Object result;

        try {
            result = joinPoint.proceed();
            long timeTaken = System.currentTimeMillis() - startTime;
            log.info("← HTTP RESPONSE: {}.{}() completed in {}ms",
                    className.substring(className.lastIndexOf('.') + 1),
                    methodName,
                    timeTaken);
            return result;
        } catch (Exception e) {
            long timeTaken = System.currentTimeMillis() - startTime;
            log.error("✗ HTTP ERROR: {}.{}() failed after {}ms with exception: {}",
                    className.substring(className.lastIndexOf('.') + 1),
                    methodName,
                    timeTaken,
                    e.getMessage());
            throw e;
        }
    }

    /**
     * After throwing advice - logs all exceptions from service layer
     */
    @AfterThrowing(pointcut = "serviceMethods()", throwing = "exception")
    public void logAfterThrowing(JoinPoint joinPoint, Throwable exception) {
        String className = joinPoint.getSignature().getDeclaringTypeName();
        String methodName = joinPoint.getSignature().getName();

        log.error("Exception in {}.{}(): {} - {}",
                className.substring(className.lastIndexOf('.') + 1),
                methodName,
                exception.getClass().getSimpleName(),
                exception.getMessage(),
                exception);
    }
}

