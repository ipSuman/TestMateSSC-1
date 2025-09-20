package com.basicsToRemember;

import com.basicsToRemember.basicToRemember;
import java.util.Random;
import java.util.Scanner;

public class takeAtest {

  public static void main(String[] args) {
    Random r0 = new Random();
    Scanner p = new Scanner(System.in);

    System.out.println("Choose Test Type :");
    System.out.println("Type     'sq'   for    SQUAREs \nType    'cb'   for     CUBEs");
    System.out.println("Type     'rs'    for    Square Root \nType     'rc'    for    Cube root");
    System.out.println("Type     'tpl'   for    TRIPLETs");
    System.out.println("Type     'alp'   for    ALPHABETs");
    System.out.println("Type     'ltr'   for    LETTERs");
    System.out.println("Type anything.. if u don't wanna choose.");
    switch (p.nextLine()) {
      case "sq":
        squareTest();
        break;
      case "cb":
        cubeTest();
        break;
      case "rs":
        reverseSquareTest();
        break;
      case "rc":
        reverseCubeTest();
        break;
      case "tpl":
        tripletsTest();
        break;
        case "alp":
        alphabetTest();
        break;
        case "ltr":
        letterTest();
        break;
      default:
        System.out.println("Okayy, I'm choosing..\n");
        int rdm = r0.nextInt(101);
        if (rdm % 3 == 0) squareTest(); // 33% chance
        else if (rdm % 4 == 0) cubeTest(); // 25% chance
        else if (rdm % 5 == 0) reverseCubeTest(); // 20% chance
        else if (rdm % 7 == 0) tripletsTest(); // 14% chance
        else reverseSquareTest(); //22+22 % (doubles of primes till 50 (15 - 3)) chance (All 25 prime - 3(3,5,7))
        break;
    }
  }

  static void squareTest() {
    System.out.println("SQUARE TEST 14 TO 30: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int q = r.nextInt(29 - 14 + 1) + 14;
      for (int e : c) {
        if (e == q) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = q;
      j++;
      System.out.println(" Q." + (i+1));
      System.out.print(" Square of " + q + " = ");
      ans = in.nextInt();
      wrong = ans == q * q ? wrong : wrong + 1;
      right = ans == q * q ? right + 1 : right;
      System.out.println(ans == q * q ? "Right 馃ケ" : "Wrong 馃が");
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }

  static void cubeTest() {
    System.out.println("CUBE TEST 11 TO 20: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int q = r.nextInt(20 - 11 + 1) + 11;
      for (int e : c) {
        if (e == q) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = q;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Cube of " + q + " = ");
      ans = in.nextInt();
      wrong = ans == q * q * q ? wrong : wrong + 1;
      right = ans == q * q * q ? right + 1 : right;
      System.out.println(ans == q * q * q ? "Right 馃挭" : "Wrong,  " + q * q * q);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }

  static void reverseCubeTest() {
    System.out.println("REVERSE CUBE TEST: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int q = r.nextInt(110) + 5;
      for (int e : c) {
        if (e == q) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = q;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Cube root of " + (q * q * q) + " = ");
      ans = in.nextInt();
      wrong = ans == q ? wrong : wrong + 1;
      right = ans == q ? right + 1 : right;
      System.out.println(ans == q ? "Right 馃槑" : "Wrong,  " + q);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }

  static void reverseSquareTest() {
    System.out.println("REVERSE SQUARE TEST: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int q = r.nextInt(200) + 15;
      for (int e : c) {
        if (e == q) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = q;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Square root of " + (q * q) + " = ");
      ans = in.nextInt();
      wrong = ans == q ? wrong : wrong + 1;
      right = ans == q ? right + 1 : right;
      System.out.println(ans == q ? "Right 馃ス" : "Wrong,  " + q);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }

  static void tripletsTest() {
    System.out.println("TRIPLETS TEST: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[][] triplets = {
      {3, 4, 5},
      {5, 12, 13},
      {7, 24, 25},
      {8, 15, 17},
      {9, 40, 41},
      {11, 60, 61},
      {12, 35, 37},
      {20, 21, 29},
      {13, 84, 85},
      {16, 63, 65},
      {20, 99, 101},
      {15, 112, 113},
      {28, 45, 53},
      {33, 50, 65},
      {39, 80, 89},
      {36, 77, 85},
      {48, 55, 73},
      {65, 72, 97}
    };
    int[] c = new int[100]; // To store Previously asked questions
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    int[] rID = new int[3];
    System.out.println("Simple or Hardcore (type 's' or 'h') : ");
    String xType = in.nextLine();
    for (int i = 0; i < 10; i++) {
      int qid = r.nextInt(17);
      for (int e : c) {
        if (e == qid) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = qid;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Complete the triplet :  ");
      rID[0] = r.nextInt(3);
      do {
        rID[1] = r.nextInt(3);
      } while (rID[1] == rID[0]);
      do {
        rID[2] = r.nextInt(3);
      } while (rID[2] == rID[1] | rID[2] == rID[0]);
      //  rID[0] = r.nextInt(3);
      //  rID[1] = rID[0] < 1 ? (rID[0] + 1) : (rID[0] - 1);  //BOTH RANDOM ID GEN ARE 😎
      //  rID[2] = 3 - (rID[0] + rID[1]);
      System.out.println();
      int ansID = 0;
      switch (xType) {
        case "s":
          System.out.print(triplets[qid][0] + "      " + triplets[qid][1] + "     ");
          ans = in.nextInt();
          ansID = triplets[qid][2];
          break;
        case "h":
          //System.out.println("rID : " + rID[0] + "  " + rID[1] + "  " + rID[2]);
          System.out.print(triplets[qid][rID[0]] + "      " + triplets[qid][rID[1]] + "     ");
          ans = in.nextInt();
          ansID = triplets[qid][rID[2]];
          break;
      }
      wrong = ans == ansID ? wrong : wrong + 1;
      right = ans == ansID ? right + 1 : right;
      System.out.println(ans == ansID ? "Right 馃ス" : "Wrong,  " + ansID);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }
  
  static void alphabetTest() {
    System.out.println("Alphabet TEST: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    char[] alphaMatrix = {'A' , 'B', 'C' , 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'};
    int j = 0; // Array Index
    int ans = 0;
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int qin = r.nextInt(26);
      for (int e : c) {
        if (e == qin) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = qin;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Index of " + alphaMatrix[qin] + " = ");
      ans = in.nextInt();
      qin++;
      wrong = ans == qin ? wrong : wrong + 1;
      right = ans == qin ? right + 1 : right;
      System.out.println(ans == qin? "Right 馃挭" : "Wrong,  " + qin);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }
  
  static void letterTest() {
    System.out.println("Letter TEST: \n");
    Scanner in = new Scanner(System.in);
    Random r = new Random();
    int[] c = new int[100]; // To store Previously asked questions
    char[] alphaMatrix = {'A' , 'B', 'C' , 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'};
    int j = 0; // Array Index
    char ans = 'a';
    int right = 0;
    int wrong = 0;
    for (int i = 0; i < 10; i++) {
      int qin = r.nextInt(26);
      for (int e : c) {
        if (e == qin) {
          i--; // Repeated questions do not counts.
          break;
        }
      }
      c[j] = qin;
      j++;
      System.out.println(" Q." + (i + 1));
      System.out.print(" Letter no." + (qin+1) + " =  ");
      ans = in.next().toUpperCase().charAt(0);
      wrong = ans == alphaMatrix[qin] ? wrong : wrong + 1;
      right = ans == alphaMatrix[qin] ? right + 1 : right;
      System.out.println(ans == alphaMatrix[qin]? "Right 馃挭" : "Wrong,  " + alphaMatrix[qin]);
    }

    System.out.println("Total: Wrong = " + wrong);
    System.out.println("Total: Right = " + right);
  }
}
